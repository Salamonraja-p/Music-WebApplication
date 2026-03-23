import { useState } from "react";
import { registerUser } from "../utils/auth";
import { Link } from "react-router-dom";
export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",      
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("All fields are required");
      return;
    }

    const res = registerUser(form);

    if (!res.success) {
      alert(res.message);
    } else {
      alert("Registered successfully");
    }
  };

  return (
    <>
  
    
   <div className="flex items-center justify-center min-h-screen bg-gray-100">
  
  <form 
    onSubmit={handleSubmit}
    className="bg-white p-8 rounded-2xl shadow-md border border-blue-400 w-96"
  >
    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
      Register
    </h2>

    <input
      type="text"
      name="name"
      placeholder="Name"
      className="w-full mb-4 p-3 rounded-lg border border-gray-300 text-gray-800 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
      onChange={handleChange}
    />

    <input
      type="email"
      name="email"
      placeholder="Email"
      className="w-full mb-4 p-3 rounded-lg border border-gray-300 text-gray-800 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
      onChange={handleChange}
    />

    <input
      type="password"
      name="password"
      placeholder="Password"
      className="w-full mb-4 p-3 rounded-lg border border-gray-300 text-gray-800 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
      onChange={handleChange}
    />

    <button
      type="submit"
      className="w-full bg-blue-500 hover:bg-blue-600 transition text-white py-3 rounded-lg font-semibold shadow-sm"
    >
      Register
    </button>

    <p className="text-gray-500 text-sm text-center mt-4">
      Already have an account?{" "}
      <Link 
        to="/" 
        className="text-blue-500 font-medium hover:underline"
      >
        Login
      </Link>
    </p>

  </form>

  </div>
  </>
  );
}