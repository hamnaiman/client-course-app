import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const [student, setStudent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudentData = async () => {
      const email = localStorage.getItem("email"); // ✅ Get from localStorage

      if (!email) {
        navigate("/login"); // ✅ Fixed route
        return;
      }

      try {
        const res = await axios.get(`http://localhost:5000/api/registrations/${email}`);
        setStudent(res.data);
      } catch (err) {
        console.error("Fetch failed", err);
        navigate("/login"); // ✅ Fixed route
      }
    };

    fetchStudentData();
  }, [navigate]);

  if (!student) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Welcome, {student.name}</h2>
      <p>Email: {student.email}</p>
      <p>Course: {student.course}</p>
      <p>Phone: {student.phone}</p>
    </div>
  );
};

export default StudentDashboard;
