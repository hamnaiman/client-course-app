import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios
      .get('https://server-course-1.onrender.com/api/courses')
      .then((res) => setCourses(res.data))
      .catch((err) => console.error('Failed to fetch courses', err));
  }, []);

  return (
    <div className="py-16 px-4 md:px-20 bg-white text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-black mb-10">
        Explore Our <span className="text-yellow-500">Courses</span>
      </h2>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {courses.map((course) => (
          <div
            key={course._id}
            className="bg-white border-2 border-transparent hover:border-yellow-400 rounded-3xl shadow-md hover:shadow-yellow-300 transition-all duration-300 p-5 text-left flex flex-col justify-between min-h-[250px] transform hover:scale-105"
          >
            <div>
              <h3 className="text-xl font-bold text-black mb-1">{course.title}</h3>
              <p className="text-sm text-gray-700 mb-2 line-clamp-2">{course.description}</p>
              <p className="text-yellow-500 font-bold mb-4">Price: ${course.price}</p>
            </div>

            <Link to="/register">
              <button className="bg-yellow-500 text-black font-semibold px-4 py-2 rounded hover:bg-yellow-600 transition duration-300">
                Enroll Now
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
