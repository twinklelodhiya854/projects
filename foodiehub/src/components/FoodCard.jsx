function FoodCard({ food, onAdd }) {
  return (
    <div className="card h-100 text-center shadow-sm">
      <div className="card-body">
        <div className="food-emoji">{food.emoji}</div>
        <h5 className="card-title">{food.name}</h5>
        <p className="text-muted small mb-1">{food.desc}</p>
        <span className="badge bg-secondary mb-2">{food.category}</span>
        <h6 className="text-danger">₹{food.price}</h6>
        <button className="btn btn-danger btn-sm" onClick={() => onAdd(food)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;
