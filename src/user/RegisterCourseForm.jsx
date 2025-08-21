import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const RegisterCourseForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    timing: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('https://server-course-1.onrender.com/api/registrations', formData);
      
      Swal.fire({
        title: '✅ Registration Successful!',
        text: 'You have been registered for the course.',
        icon: 'success',
        confirmButtonColor: '#facc15', // yellow button
      });

      setFormData({ name: '', email: '', phone: '', course: '', timing: '', notes: '' });
    } catch (error) {
      Swal.fire({
        title: '❌ Failed!',
        text: 'Something went wrong. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ef4444', // red button
      });
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-lg mt-10 border border-yellow-400">
      <h2 className="text-3xl font-bold text-yellow-600 mb-6 text-center">Course Registration</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {['name', 'email', 'phone', 'course', 'timing'].map((field) => (
          <input
            key={field}
            type={field === 'email' ? 'email' : 'text'}
            name={field}
            placeholder={
              field === 'course'
                ? 'Course Name'
                : field === 'timing'
                ? 'Preferred Timing'
                : field === 'phone'
                ? 'Phone Number'
                : field === 'email'
                ? 'Email Address'
                : 'Full Name'
            }
            value={formData[field]}
            onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            required={field !== 'timing'}
          />
        ))}

        <textarea
          name="notes"
          placeholder="Additional Notes (optional)"
          value={formData.notes}
          onChange={handleChange}
          className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          rows={3}
        />

        <button
          type="submit"
          className={`bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-2 rounded-lg w-full transform transition-all duration-300 ${
            loading ? 'animate-pulse' : 'hover:scale-105'
          }`}
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default RegisterCourseForm;
