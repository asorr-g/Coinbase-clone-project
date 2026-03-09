import { useState } from "react";
import { Link } from "react-router-dom";

function SignIn() {
  const [email, setEmail] = useState("");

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

          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-2 border-[#0052FF] rounded-lg px-4 py-3.5 focus:outline-none focus:ring-0 text-[15px]"
              autoFocus
            />
          </div>

          <button className="w-full bg-[#8fb3ff] text-white font-semibold py-3.5 rounded-full mb-6 transition cursor-pointer">
            Continue
          </button>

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
            <button className="w-full flex items-center justify-center gap-3 bg-[#f3f4f6] hover:bg-gray-200 transition rounded-full py-3.5 font-semibold text-gray-900 text-[15px]">
              <span className="font-bold text-[16px]">G</span>
              Sign in with Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 bg-[#f3f4f6] hover:bg-gray-200 transition rounded-full py-3.5 font-semibold text-gray-900 text-[15px]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.78 1.18-.19 2.29-.88 4.07-.84 1.58.12 2.92.81 3.75 1.96-3.32 1.76-2.6 6.38.74 7.6-.74 1.4-1.57 2.72-3.64 3.47zM12.03 7.25c-.21-2.93 2.5-5.32 5.06-5.25.32 2.76-2.56 5.34-5.06 5.25z"/>
              </svg>
              Sign in with Apple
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
