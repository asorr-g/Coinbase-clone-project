import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../api";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        alert(`Welcome back, ${data.name}!`);
        navigate("/");
      } else {
        // Error from backend
        setError(data.message || "Failed to sign in");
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

      <main className="flex flex-col items-center justify-center pt-10 px-6">
        <div className="w-full max-w-[420px]">
          <h1 className="text-[32px] font-bold text-gray-900 mb-8 text-center tracking-[-0.02em]">
            Sign in to Coinbase
          </h1>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm font-medium border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSignIn}>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-2 border-gray-200 focus:border-[#0052FF] rounded-lg px-4 py-3.5 focus:outline-none focus:ring-0 text-[15px]"
                autoFocus
              />
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-end mb-2">
                <label className="block text-sm font-semibold text-gray-900">
                  Password
                </label>
                <span className="text-[11px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">DEMO APP: Do not use real passwords</span>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-2 border-gray-200 focus:border-[#0052FF] rounded-lg px-4 py-3.5 focus:outline-none focus:ring-0 text-[15px]"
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
              className="w-full bg-[#0052FF] hover:bg-blue-700 text-white font-semibold py-3.5 rounded-full mb-6 transition cursor-pointer"
            >
              Continue
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-[1px] bg-gray-200"></div>
            <span className="text-gray-400 text-xs font-semibold tracking-wider">OR</span>
            <div className="flex-1 h-[1px] bg-gray-200"></div>
          </div>

          {/* Social Buttons */}
          <div className="flex flex-col gap-3 mb-8">
            <button className="w-full flex items-center justify-center gap-3 bg-[#f3f4f6] hover:bg-gray-200 transition rounded-full py-3.5 font-semibold text-gray-900 text-[15px]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
              </svg>
              Sign in with Passkey
            </button>
          </div>

          <p className="text-center font-semibold text-gray-900 text-[14px] mb-8">
            Don't have an account?{" "}
            <Link to="/signup" className="text-[#0052FF] hover:underline">
              Sign up
            </Link>
          </p>

          <p className="text-center text-[#5b616e] text-[13px] leading-relaxed px-4">
            Not your device? Use a private window. See our{" "}
            <span className="text-[#5b616e] underline cursor-pointer hover:text-gray-900">Privacy Policy</span> for more info.
          </p>

        </div>
      </main>
    </div>
  );
}

export default SignIn;
