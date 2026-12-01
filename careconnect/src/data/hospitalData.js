// Departments, doctors and time slots are stored in simple arrays (no database).
export const departments = [
  { id: 1, name: "General Medicine", emoji: "🩺", desc: "Fever, cold, cough, general health problems" },
  { id: 2, name: "Cardiology", emoji: "❤️", desc: "Heart related problems and check-ups" },
  { id: 3, name: "Orthopedics", emoji: "🦴", desc: "Bone, joint and muscle problems" },
  { id: 4, name: "Pediatrics", emoji: "🧒", desc: "Healthcare for babies and children" },
  { id: 5, name: "Dermatology", emoji: "🧴", desc: "Skin, hair and nail problems" },
  { id: 6, name: "Dental", emoji: "🦷", desc: "Teeth and gum treatment" },
];

export const doctors = [
  { id: 1, name: "Dr. Amit Shah", department: "General Medicine", experience: 12, timing: "9 AM - 1 PM" },
  { id: 2, name: "Dr. Neha Patel", department: "General Medicine", experience: 8, timing: "2 PM - 6 PM" },
  { id: 3, name: "Dr. Rakesh Mehta", department: "Cardiology", experience: 15, timing: "10 AM - 2 PM" },
  { id: 4, name: "Dr. Kiran Joshi", department: "Orthopedics", experience: 10, timing: "9 AM - 1 PM" },
  { id: 5, name: "Dr. Pooja Desai", department: "Pediatrics", experience: 9, timing: "10 AM - 4 PM" },
  { id: 6, name: "Dr. Sanjay Trivedi", department: "Dermatology", experience: 7, timing: "11 AM - 5 PM" },
  { id: 7, name: "Dr. Hetal Vora", department: "Dental", experience: 6, timing: "10 AM - 6 PM" },
];

export const timeSlots = [
  "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
];
