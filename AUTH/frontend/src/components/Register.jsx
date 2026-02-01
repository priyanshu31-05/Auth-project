import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {

   const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log({ name, email, mobile, password });

  try {
    let res = await axios.post("http://localhost:3000/api/users/register",
        {name,email,password,mobile},
        {withCredentials:true })

       setMessage(res.data.message || "Registered successfully!");

       setTimeout(() => {
        navigate("/login");
      }, 1500);
     
     setName("");
     setEmail("");
     setMobile("");
     setPassword("");

  } catch (err) {
    console.log(err.response || err.message);
    setMessage(err.response?.data?.message || "Registration failed!");
  }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center">Register</h2>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          placeholder="Enter your mobile number"
          value={mobile}
          required
          onChange={(e) => setMobile(e.target.value)}
          className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
        >
          Submit
        </button>

        {message && <p className="text-center mt-2 text-red-500">{message}</p>}
        <p className="text-center text-sm">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-blue-600 font-semibold"
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
};

export default Register;
