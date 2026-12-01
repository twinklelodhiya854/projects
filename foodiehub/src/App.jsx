import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

// Read saved cart from browser localStorage (not a database)
function getSavedCart() {
  try {
    return JSON.parse(localStorage.getItem("foodiehub_cart")) || [];
  } catch (error) {
    return [];
  }
}

function App() {
  const [cart, setCart] = useState(getSavedCart);
  const [lastOrder, setLastOrder] = useState(null);

  // Save cart whenever it changes so it stays after page refresh
  useEffect(() => {
    localStorage.setItem("foodiehub_cart", JSON.stringify(cart));
  }, [cart]);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  function addToCart(food) {
    const found = cart.find((item) => item.id === food.id);
    if (found) {
      setCart(cart.map((item) => (item.id === food.id ? { ...item, qty: item.qty + 1 } : item)));
    } else {
      setCart([...cart, { ...food, qty: 1 }]);
    }
  }

  // change = +1 or -1. If quantity becomes 0, item is removed
  function changeQty(id, change) {
    const updated = cart.map((item) => (item.id === id ? { ...item, qty: item.qty + change } : item));
    setCart(updated.filter((item) => item.qty > 0));
  }

  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function placeOrder(customer) {
    setLastOrder({
      orderId: "FH" + Date.now().toString().slice(-6),
      customer: customer,
      items: cart,
      total: total,
    });
    setCart([]);
  }

  return (
    <>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} changeQty={changeQty} removeItem={removeItem} total={total} />} />
        <Route path="/checkout" element={<Checkout cart={cart} total={total} placeOrder={placeOrder} />} />
        <Route path="/success" element={<OrderSuccess lastOrder={lastOrder} />} />
      </Routes>
    </>
  );
}

export default App;
