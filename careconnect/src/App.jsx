import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Departments from "./pages/Departments";
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import Admin from "./pages/Admin";

// Read saved appointments from browser localStorage (not a database)
function getSavedAppointments() {
  try {
    return JSON.parse(localStorage.getItem("careconnect_appointments")) || [];
  } catch (error) {
    return [];
  }
}

function App() {
  const [appointments, setAppointments] = useState(getSavedAppointments);

  // Save appointments whenever they change so they stay after page refresh
  useEffect(() => {
    localStorage.setItem("careconnect_appointments", JSON.stringify(appointments));
  }, [appointments]);

  function addAppointment(appointment) {
    setAppointments([...appointments, appointment]);
  }

  function updateStatus(id, status) {
    setAppointments(appointments.map((a) => (a.id === id ? { ...a, status: status } : a)));
  }

  function deleteAppointment(id) {
    if (window.confirm("Delete this appointment record?")) {
      setAppointments(appointments.filter((a) => a.id !== id));
    }
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/book" element={<BookAppointment appointments={appointments} addAppointment={addAppointment} />} />
        <Route path="/admin" element={<Admin appointments={appointments} updateStatus={updateStatus} deleteAppointment={deleteAppointment} />} />
      </Routes>
    </>
  );
}

export default App;
