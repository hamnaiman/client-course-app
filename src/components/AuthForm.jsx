import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password } = formData;

    try {
      const url = isLogin
        ? "https://server-course-1.onrender.com/api/auth/login"
        : "https://server-course-1.onrender.com/api/auth/signup";

      const payload = isLogin ? { email, password } : { name, email, password };

      const res = await axios.post(url, payload);

      const { token, user } = res.data;

      toast.success(res.data.message); // ✅ Success toast

      // Save auth info
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // Redirect by role
      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      // ❌ Error toast
      const msg = err.response?.data?.message || "Something went wrong";
      toast.error(msg);
      console.error("Auth error:", msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-black">
      <div className="w-full max-w-md bg-white border border-yellow-400 p-8 rounded-xl shadow-2xl transition-all duration-300 hover:scale-[1.02]">
        <h2 className="text-3xl font-bold text-center text-yellow-500 mb-6">
          {isLogin ? "Login to Your Account" : "Create an Account"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded bg-white text-black placeholder-gray-400 border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white text-black placeholder-gray-400 border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white text-black placeholder-gray-400 border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            required
          />

          <button
            type="submit"
            className="w-full bg-yellow-500 text-black font-bold py-2 rounded hover:bg-yellow-600 transition-all duration-300 transform hover:scale-[1.03]"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-black">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="underline text-yellow-500 font-semibold hover:text-yellow-600 transition"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthForm;
