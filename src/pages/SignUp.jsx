import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../api";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Success!
        alert("Account created successfully!");
        navigate("/");
      } else {
        // Error from backend
        setError(data.message || "Failed to create account");
      }
    } catch (err) {
      setError("Server error. Please make sure the backend is running.");
    }
  };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif]">
      {/* Top Logo Bar */}
      <div className="p-6">
        <Link to="/">
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="20" fill="#0052FF" />
            <path
              d="M20 8C13.373 8 8 13.373 8 20C8 26.627 13.373 32 20 32C25.822 32 30.704 27.969 31.747 22.5H25.4C24.478 25.107 22.444 27 20 27C16.686 27 14 23.866 14 20C14 16.134 16.686 13 20 13C22.444 13 24.478 14.893 25.4 17.5H31.747C30.704 12.031 25.822 8 20 8Z"
              fill="white"
            />
          </svg>
        </Link>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col items-center justify-center pt-8 pb-16 px-4">
        <div className="w-full max-w-[480px]">
          <h1 className="text-[32px] font-bold text-gray-900 mb-8 text-center tracking-[-0.02em]">
            Create your account
          </h1>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm font-medium border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSignUp} className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Full Legal Name
              </label>
              <input
                type="text"
                placeholder="Satoshi Nakamoto"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border-2 border-gray-200 focus:border-[#0052FF] rounded-lg px-4 py-3.5 focus:outline-none focus:ring-0 text-[15px]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-2 border-gray-200 focus:border-[#0052FF] rounded-lg px-4 py-3.5 focus:outline-none focus:ring-0 text-[15px]"
                required
              />
            </div>

            <div className="mb-2">
              <div className="flex justify-between items-end mb-2">
                <label className="block text-sm font-semibold text-gray-900">
                  Password
                </label>
                <span className="text-[11px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">DEMO APP: Do not use real passwords</span>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-2 border-gray-200 focus:border-[#0052FF] rounded-lg px-4 py-3.5 focus:outline-none focus:ring-0 text-[15px]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#0052FF] hover:bg-blue-700 text-white font-semibold py-4 rounded-full mt-2 transition cursor-pointer text-[15px]"
            >
              Create free account
            </button>
          </form>

          <p className="text-center font-semibold text-gray-900 text-[14px] mt-8 mb-4">
            Already have an account?{" "}
            <Link to="/signin" className="text-[#0052FF] hover:underline">
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default SignUp;
