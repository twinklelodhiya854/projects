import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { departments, doctors } from "../data/hospitalData";

function Doctors() {
  const [searchParams] = useSearchParams();
  const [selected, setSelected] = useState(searchParams.get("dept") || "All");

  const visibleDoctors = doctors.filter((doc) => selected === "All" || doc.department === selected);

  return (
    <div className="container py-4">
      <h2 className="mb-3">Our Doctors</h2>

      <select className="form-select mb-3 select-width" value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="All">All Departments</option>
        {departments.map((dept) => (
          <option key={dept.id} value={dept.name}>{dept.name}</option>
        ))}
      </select>

      <div className="row g-3">
        {visibleDoctors.map((doc) => (
          <div className="col-12 col-sm-6 col-md-4" key={doc.id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5>👨‍⚕️ {doc.name}</h5>
                <p className="mb-1"><strong>Department:</strong> {doc.department}</p>
                <p className="mb-1"><strong>Experience:</strong> {doc.experience} years</p>
                <p className="mb-2"><strong>Timing:</strong> {doc.timing}</p>
                <Link to="/book" className="btn btn-sm btn-primary">Book Appointment</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;
