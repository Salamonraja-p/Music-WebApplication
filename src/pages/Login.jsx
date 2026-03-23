import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../utils/auth";
import { Link } from "react-router-dom";


export default function Login() {
const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  if (!form.email || !form.password) {
    alert("All fields required");
    return;
  }

  const res = loginUser(form.email, form.password);

  if (!res.success) {
    alert(res.message);
  } else {
    alert("Login success");

    navigate("/home"); 
  }
};

  return (
    <>
     
   
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <form 
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md border border-blue-400 w-96"
      >
        <h2 className="text-2xl font-bold text-black mb-6 text-center">
          Login
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full mb-4 p-3 rounded bg-white-700 text-black outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full mb-4 p-3 rounded bg-white-700 text-black outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-blue-500  text-white py-3 rounded font-semibold"
        >
          Login
        </button>
        <p className="text-gray-500 text-sm text-center mt-4">
         Don’t have an account?{" "}
        <Link 
         to="/register" 
         className="text-blue-500 hover:underline"
         >
         Register
        </Link>
        </p>

        </form>
 
         </div>
        </>
  );
}