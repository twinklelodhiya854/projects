import { useState } from "react";
import { departments, doctors, timeSlots } from "../data/hospitalData";

// Today's date in yyyy-mm-dd format (used to block past dates)
function getToday() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

const emptyForm = {
  name: "",
  age: "",
  gender: "",
  phone: "",
  email: "",
  department: "",
  doctor: "",
  date: "",
  time: "",
  problem: "",
};

function BookAppointment({ appointments, addAppointment }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(null);

  // Show only doctors of the selected department
  const departmentDoctors = doctors.filter((doc) => doc.department === form.department);

  function handleChange(e) {
    const { name, value } = e.target;
    // When department changes, clear the selected doctor
    if (name === "department") {
      setForm({ ...form, department: value, doctor: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function validate() {
    const newErrors = {};

    if (form.name.trim() === "") {
      newErrors.name = "Patient name is required.";
    } else if (!/^[A-Za-z ]{3,}$/.test(form.name.trim())) {
      newErrors.name = "Name must have at least 3 letters (only alphabets).";
    }

    if (form.age === "") {
      newErrors.age = "Age is required.";
    } else if (!/^[0-9]+$/.test(form.age) || Number(form.age) < 1 || Number(form.age) > 120) {
      newErrors.age = "Age must be a number between 1 and 120.";
    }

    if (form.gender === "") {
      newErrors.gender = "Please select gender.";
    }

    if (form.phone.trim() === "") {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[6-9][0-9]{9}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10 digit number starting with 6-9.";
    }

    if (form.email.trim() === "") {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (form.department === "") {
      newErrors.department = "Please select a department.";
    }

    if (form.doctor === "") {
      newErrors.doctor = "Please select a doctor.";
    }

    if (form.date === "") {
      newErrors.date = "Please select appointment date.";
    } else if (form.date < getToday()) {
      newErrors.date = "Past dates are not allowed.";
    } else if (new Date(form.date + "T00:00:00").getDay() === 0) {
      newErrors.date = "Hospital OPD is closed on Sunday.";
    }

    if (form.time === "") {
      newErrors.time = "Please select a time slot.";
    }

    if (form.problem.trim() === "") {
      newErrors.problem = "Please describe your problem.";
    } else if (form.problem.trim().length < 10) {
      newErrors.problem = "Problem description must be at least 10 characters.";
    }

    // Same doctor, same date and same time cannot be booked twice
    if (form.doctor && form.date && form.time) {
      const alreadyBooked = appointments.some(
        (a) => a.doctor === form.doctor && a.date === form.date && a.time === form.time && a.status !== "Cancelled"
      );
      if (alreadyBooked) {
        newErrors.time = "This slot is already booked. Please choose another time.";
      }
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const newAppointment = {
        id: "CC" + Date.now().toString().slice(-6),
        ...form,
        name: form.name.trim(),
        status: "Pending",
      };
      addAppointment(newAppointment);
      setConfirmed(newAppointment);
      setForm(emptyForm);
    }
  }

  function inputClass(field) {
    return "form-control " + (errors[field] ? "is-invalid" : "");
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3">Book Appointment</h2>

      {confirmed && (
        <div className="alert alert-success">
          <strong>Appointment booked!</strong> Your appointment ID is <strong>{confirmed.id}</strong>.<br />
          {confirmed.name}, {confirmed.doctor} - {confirmed.date} at {confirmed.time}.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Patient Name</label>
            <input name="name" className={inputClass("name")} value={form.name} onChange={handleChange} />
            <div className="invalid-feedback">{errors.name}</div>
          </div>

          <div className="col-md-3">
            <label className="form-label">Age</label>
            <input name="age" maxLength="3" className={inputClass("age")} value={form.age} onChange={handleChange} />
            <div className="invalid-feedback">{errors.age}</div>
          </div>

          <div className="col-md-3">
            <label className="form-label">Gender</label>
            <select name="gender" className={"form-select " + (errors.gender ? "is-invalid" : "")} value={form.gender} onChange={handleChange}>
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <div className="invalid-feedback">{errors.gender}</div>
          </div>

          <div className="col-md-6">
            <label className="form-label">Phone Number</label>
            <input name="phone" maxLength="10" className={inputClass("phone")} value={form.phone} onChange={handleChange} />
            <div className="invalid-feedback">{errors.phone}</div>
          </div>

          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input name="email" className={inputClass("email")} value={form.email} onChange={handleChange} />
            <div className="invalid-feedback">{errors.email}</div>
          </div>

          <div className="col-md-6">
            <label className="form-label">Department</label>
            <select name="department" className={"form-select " + (errors.department ? "is-invalid" : "")} value={form.department} onChange={handleChange}>
              <option value="">Select department</option>
              {departments.map((d) => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
            <div className="invalid-feedback">{errors.department}</div>
          </div>

          <div className="col-md-6">
            <label className="form-label">Doctor</label>
            <select name="doctor" className={"form-select " + (errors.doctor ? "is-invalid" : "")} value={form.doctor} onChange={handleChange} disabled={form.department === ""}>
              <option value="">{form.department === "" ? "Select department first" : "Select doctor"}</option>
              {departmentDoctors.map((doc) => (
                <option key={doc.id} value={doc.name}>{doc.name} ({doc.timing})</option>
              ))}
            </select>
            <div className="invalid-feedback">{errors.doctor}</div>
          </div>

          <div className="col-md-6">
            <label className="form-label">Appointment Date</label>
            <input type="date" name="date" min={getToday()} className={inputClass("date")} value={form.date} onChange={handleChange} />
            <div className="invalid-feedback">{errors.date}</div>
          </div>

          <div className="col-md-6">
            <label className="form-label">Time Slot</label>
            <select name="time" className={"form-select " + (errors.time ? "is-invalid" : "")} value={form.time} onChange={handleChange}>
              <option value="">Select time</option>
              {timeSlots.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <div className="invalid-feedback">{errors.time}</div>
          </div>

          <div className="col-12">
            <label className="form-label">Problem / Symptoms</label>
            <textarea name="problem" rows="3" className={inputClass("problem")} value={form.problem} onChange={handleChange}></textarea>
            <div className="invalid-feedback">{errors.problem}</div>
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary">Book Appointment</button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default BookAppointment;
