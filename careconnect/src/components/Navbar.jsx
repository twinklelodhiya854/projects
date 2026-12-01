import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-primary px-3">
      <NavLink to="/" className="navbar-brand fw-bold">🏥 CareConnect</NavLink>
      <div className="d-flex flex-wrap gap-3">
        <NavLink to="/" className="nav-link text-white p-0">Home</NavLink>
        <NavLink to="/departments" className="nav-link text-white p-0">Departments</NavLink>
        <NavLink to="/doctors" className="nav-link text-white p-0">Doctors</NavLink>
        <NavLink to="/book" className="nav-link text-white p-0">Book Appointment</NavLink>
        <NavLink to="/admin" className="nav-link text-white p-0">Admin</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
