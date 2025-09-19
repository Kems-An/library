import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function Signup() {
  const [username, setUsername] = useState(""); // store username input
  const [password, setPassword] = useState(""); // store password input
  const [error, setError] = useState(""); // store error messages
  const [success, setSuccess] = useState(""); // store success messages
  const navigate = useNavigate(); // hook for navigation

  const handleSignup = async () => {
    if (!username || !password) {
      // check if fields are empty
      setError("Please enter username and password");
      return;
    }

    try {
      await api.post("/signup", { username, password }); // call signup API
      setSuccess("Signup successful! Redirecting to login...");
      setError(""); // clear previous errors
      setTimeout(() => navigate("/login"), 2000); // redirect after 2s
    } catch (err: any) {
      if (err.response?.data?.detail) {
        setError(err.response.data.detail); // show backend error message
      } else {
        setError("Signup failed. Please try again.");
      }
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 shadow-lg w-80 h-100 flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-6 text-center text-cyan-600">Signup</h1>

        {/* Show error message */}
        <div className="relative w-full max-w-sm mx-auto h-6">
        {error && <p className="text-red-500 absolute top-0 left-0 w-full text-sm text-center">{error}</p>}</div>
        {/* Show success message */}
        <div className="relative w-full max-w-sm mx-auto ">
        {success && <p className="text-green-500 absolute top-0 left-0 text-sm text-center w-full">{success}</p>}</div>

        <div>

        {/* Username input */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-3 px-4 py-2 border-0 focus:outline-none bg-gray-200"
        />
        {/* Password input */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-5 px-4 py-2 border-0 focus:outline-none bg-gray-200"
        />
        
        </div>
        {/* Signup button */}
        <button
          onClick={handleSignup}
          className="w-full bg-cyan-600 text-white py-2 hover:bg-blue-700 transition"
        >
          Signup
        </button>
        <p className="text-sm text-end ">already have an account?  <Link to= "/login"><span className="text-blue-800 cursor-pointer underline ">Login</span> </Link> </p>
      </div>
    </div>
  );
}

export default Signup;
