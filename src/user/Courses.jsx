import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios
      .get("https://server-course-1.onrender.com/api/courses") // ✅ Updated live backend URL
      .then((res) => setCourses(res.data))
      .catch((err) => console.error("Failed to fetch courses", err));
  }, []);

  return (
    <div className="py-16 px-4 md:px-20 bg-white text-center">
      {/* 🔥 Animated Heading */}
      <motion.h2
        className="text-3xl md:text-4xl font-extrabold text-black mb-6 relative inline-block"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Explore Our{" "}
        <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
          Courses
        </span>
        {/* Underline animated bar */}
        <motion.span
          className="block w-0 h-1 bg-yellow-500 mx-auto mt-3 rounded-full"
          animate={{ width: "80px" }}
          transition={{ duration: 0.8, delay: 0.5 }}
        ></motion.span>
      </motion.h2>

      {/* 🔥 Animated Course Cards */}
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-10">
        {courses.map((course, index) => (
          <motion.div
            key={course._id}
            className="bg-white border border-gray-200 rounded-3xl shadow-md p-5 text-left flex flex-col justify-between min-h-[250px] relative"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 8px 25px rgba(251, 191, 36, 0.6)", // yellow glow
            }}
          >
            <div>
              <h3 className="text-xl font-bold text-black mb-1">{course.title}</h3>
              <p className="text-sm text-gray-700 mb-2 line-clamp-2">
                {course.description}
              </p>
              <p className="text-yellow-500 font-bold mb-4">
                Price: ${course.price}
              </p>
            </div>

            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-yellow-500 text-black font-semibold px-4 py-2 rounded hover:bg-yellow-600 transition duration-300"
              >
                Enroll Now
              </motion.button>
            </Link>

            {/* 🔥 Yellow Bottom Border Accent */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400 rounded-b-3xl"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
