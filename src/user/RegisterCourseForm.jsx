import React, { useState } from 'react';
import axios from 'axios';

const RegisterCourseForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    timing: '',
    notes: '',
  });

  const [success, setSuccess] = useState(false);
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
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', course: '', timing: '', notes: '' });
    } catch (error) {
      alert('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-lg mt-10 border border-yellow-400">
      <h2 className="text-3xl font-bold text-yellow-600 mb-6 text-center">Course Registration</h2>

      {success && (
        <p className="text-green-600 font-semibold text-center mb-4 animate-pulse">
          ✅ Registration Successful!
        </p>
      )}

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
