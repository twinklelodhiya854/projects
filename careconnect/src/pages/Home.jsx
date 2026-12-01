import { Link } from "react-router-dom";
import { departments, doctors } from "../data/hospitalData";

function Home() {
  return (
    <div className="container py-5 text-center">
      <h1 className="text-primary">Welcome to CareConnect Hospital</h1>
      <p className="lead">Explore departments, meet our doctors and book your appointment online.</p>
      <Link to="/book" className="btn btn-primary btn-lg me-2">Book Appointment</Link>
      <Link to="/doctors" className="btn btn-outline-primary btn-lg">Our Doctors</Link>

      <div className="row mt-5 g-3">
        <div className="col-md-4">
          <div className="card p-3"><h2>{departments.length}</h2><p className="mb-0">Departments</p></div>
        </div>
        <div className="col-md-4">
          <div className="card p-3"><h2>{doctors.length}</h2><p className="mb-0">Doctors</p></div>
        </div>
        <div className="col-md-4">
          <div className="card p-3"><h2>Mon - Sat</h2><p className="mb-0">OPD Days (Sunday closed)</p></div>
        </div>
      </div>
    </div>
  );
}

export default Home;
