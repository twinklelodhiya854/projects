import { Link } from "react-router-dom";

function Cart({ cart, changeQty, removeItem, total }) {
  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h3>Your cart is empty 🛒</h3>
        <Link to="/" className="btn btn-danger mt-3">Browse Menu</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3">Your Cart</h2>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.emoji} {item.name}</td>
                <td>₹{item.price}</td>
                <td>
                  <button className="btn btn-outline-secondary btn-sm" onClick={() => changeQty(item.id, -1)}>-</button>
                  <span className="mx-2">{item.qty}</span>
                  <button className="btn btn-outline-secondary btn-sm" onClick={() => changeQty(item.id, 1)}>+</button>
                </td>
                <td>₹{item.price * item.qty}</td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeItem(item.id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="text-end">Total: ₹{total}</h4>
      <div className="text-end">
        <Link to="/checkout" className="btn btn-danger">Proceed to Checkout</Link>
      </div>
    </div>
  );
}

export default Cart;
