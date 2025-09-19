import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function Login() {
  const [username, setUsername] = useState(""); // store username input
  const [password, setPassword] = useState(""); // store password input
  const [error, setError] = useState(""); // store error messages
  const navigate = useNavigate(); // hook for navigation

  const handleLogin = async () => {
    if (!username || !password) {
      // check if fields are empty
      setError("Please enter username and password");
      return;
    }

    try {
      const res = await api.post("/login", { username, password }); // call login API
      localStorage.setItem("access_token", res.data.access_token); // store JWT token
      navigate("/dashboard"); // redirect to dashboard
    } catch (err: any) {
      setError(err.response?.data?.detail || "Login failed"); // show backend error
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10  shadow-lg w-80 h-100 flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-6 text-center text-cyan-600">
          Login
        </h1>

        {/* Show error message */}
        <div className="relative w-full max-w-sm mx-auto h-6">
          {error && (
            <p className="text-red-500 text-sm text-center w-full top-0 left-0 absolute">{error}</p>
          )}
        </div>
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
            className="w-full mb-5 px-4 py-2  border-0 focus:outline-none bg-gray-200"
          />
          <p className="text-sm text-end text-blue-800 cursor-pointer">
            forgot password?
          </p>
        </div>
        {/* Login button */}
        <button
          onClick={handleLogin}
          className="w-full bg-cyan-600 text-white py-2 hover:bg-blue-700 transition"
        >
          Login
        </button>
        <p className="text-sm text-end">
          don't have an account?{" "}
          <Link to="/signup">
            <span className="text-blue-800 underline cursor-pointer">
              signup
            </span>
          </Link>{" "}
        </p>
      </div>
    </div>
  );
}

export default Login;
