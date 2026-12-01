import { Link } from "react-router-dom";
import { departments } from "../data/hospitalData";

function Departments() {
  return (
    <div className="container py-4">
      <h2 className="mb-3">Our Departments</h2>
      <div className="row g-3">
        {departments.map((dept) => (
          <div className="col-12 col-sm-6 col-md-4" key={dept.id}>
            <div className="card h-100 text-center shadow-sm">
              <div className="card-body">
                <div className="big-emoji">{dept.emoji}</div>
                <h5>{dept.name}</h5>
                <p className="text-muted">{dept.desc}</p>
                <Link to={"/doctors?dept=" + encodeURIComponent(dept.name)} className="btn btn-sm btn-outline-primary">
                  View Doctors
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Departments;
