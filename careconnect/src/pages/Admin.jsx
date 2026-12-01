import { useState } from "react";

function Admin({ appointments, updateStatus, deleteAppointment }) {
  const [filter, setFilter] = useState("All");

  const visible = appointments.filter((a) => filter === "All" || a.status === filter);

  function badgeClass(status) {
    if (status === "Completed") return "bg-success";
    if (status === "Cancelled") return "bg-danger";
    return "bg-warning text-dark";
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3">Admin - Appointment Records</h2>

      <select className="form-select mb-3 select-width" value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All Appointments</option>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      {visible.length === 0 ? (
        <p className="text-muted">No appointments found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Phone</th>
                <th>Doctor</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.name} ({a.age}, {a.gender})</td>
                  <td>{a.phone}</td>
                  <td>{a.doctor}<br /><small className="text-muted">{a.department}</small></td>
                  <td>{a.date}<br />{a.time}</td>
                  <td><span className={"badge " + badgeClass(a.status)}>{a.status}</span></td>
                  <td>
                    {a.status === "Pending" && (
                      <>
                        <button className="btn btn-sm btn-success me-1" onClick={() => updateStatus(a.id, "Completed")}>Complete</button>
                        <button className="btn btn-sm btn-warning me-1" onClick={() => updateStatus(a.id, "Cancelled")}>Cancel</button>
                      </>
                    )}
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteAppointment(a.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Admin;
