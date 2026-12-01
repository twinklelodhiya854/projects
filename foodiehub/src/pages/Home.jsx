import { useState } from "react";
import foods from "../data/foods";
import FoodCard from "../components/FoodCard";

const categories = ["All", "Pizza", "Burger", "Snacks", "Chinese", "Meals", "Drinks"];

function Home({ addToCart }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  // Filter foods by category and search text
  const visibleFoods = foods.filter((food) => {
    const matchCategory = category === "All" || food.category === category;
    const matchSearch = food.name.toLowerCase().includes(search.trim().toLowerCase());
    return matchCategory && matchSearch;
  });

  function handleAdd(food) {
    addToCart(food);
    setMessage(food.name + " added to cart!");
    setTimeout(() => setMessage(""), 1500);
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3">Our Menu</h2>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="mb-3">
        {categories.map((cat) => (
          <button
            key={cat}
            className={"btn btn-sm me-2 mb-2 " + (category === cat ? "btn-danger" : "btn-outline-danger")}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {message && <div className="alert alert-success py-2">{message}</div>}

      {visibleFoods.length === 0 && <p className="text-muted">No food found.</p>}

      <div className="row g-3">
        {visibleFoods.map((food) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={food.id}>
            <FoodCard food={food} onAdd={handleAdd} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
