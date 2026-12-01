import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar navbar-dark bg-danger px-3">
      <Link to="/" className="navbar-brand fw-bold">
        🍔 FoodieHub
      </Link>
      <Link to="/cart" className="btn btn-light">
        🛒 Cart <span className="badge bg-danger">{cartCount}</span>
      </Link>
    </nav>
  );
}

export default Navbar;
