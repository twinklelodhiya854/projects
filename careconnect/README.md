# CareConnect - Hospital Management Website

A simple student-level hospital website built with **React.js** and **Bootstrap**.
There is **no database and no REST API**. Departments and doctors are stored in
`src/data/hospitalData.js`, and booked appointments are kept in React state
(saved in the browser's localStorage so they stay after refresh).

## Technology Stack
React.js, JavaScript, React Router, Bootstrap, CSS, localStorage

## Features
- Home, Departments and Doctors pages (filter doctors by department)
- Appointment booking form with proper validation:
  name, age (1-120), gender, phone (10 digits, starts with 6-9), email,
  department, doctor (depends on department), date (no past date, no Sunday),
  time slot (no double booking), problem (min 10 characters)
- Admin page to view appointments, mark Completed / Cancelled, delete records and filter by status

## How to Run
1. Install Node.js (https://nodejs.org)
2. Open this folder in terminal / VS Code
3. `npm install`
4. `npm run dev`
5. Open the link shown in terminal (usually http://localhost:5173)

## Folder Structure
- `src/data/hospitalData.js` - departments, doctors, time slots
- `src/components/` - Navbar
- `src/pages/` - Home, Departments, Doctors, BookAppointment, Admin
- `src/App.jsx` - routes + appointment logic
