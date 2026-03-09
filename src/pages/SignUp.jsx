import { Link } from "react-router-dom";

function SignUp() {
  return (
    <div className="min-h-screen bg-white">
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
        <h1 className="text-[28px] md:text-[32px] font-semibold text-gray-900 mb-8 text-center max-w-sm leading-tight tracking-[-0.01em]">
          What kind of account are you creating?
        </h1>

        <div className="w-full max-w-[480px] flex flex-col gap-4">
          
          {/* Personal Account Option */}
          <div className="border border-gray-200 rounded-xl p-6 flex items-start gap-6 cursor-pointer hover:border-gray-900 transition-colors shadow-sm hover:shadow-md">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center relative">
               {/* Simplified Personal Icon mimicking screenshot */}
               <div className="absolute top-1 w-4 h-4 rounded-full bg-[#0052FF]"></div>
               <div className="absolute bottom-2 w-8 h-5 bg-[#0052FF] rounded-t-lg"></div>
               <div className="absolute -bottom-1 -right-1 bg-black w-5 h-5 rounded-full flex items-center justify-center z-10 border-2 border-white">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
               </div>
               <div className="absolute top-0 bottom-0 left-0 right-0 border-l-[12px] border-r-[12px] border-gray-200 rounded-sm opacity-50 -z-10 mix-blend-multiply"></div>
            </div>
            <div>
              <h2 className="text-[17px] font-semibold text-gray-900 mb-1">Personal</h2>
              <p className="text-[#5b616e] text-[15px]">Trade crypto as an individual.</p>
            </div>
          </div>

          {/* Business Account Option */}
          <div className="border border-gray-200 rounded-xl p-6 flex items-start gap-6 cursor-pointer hover:border-gray-900 transition-colors shadow-sm hover:shadow-md">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center relative">
               {/* Simplified Business Icon mimicking screenshot */}
               <div className="absolute top-1 left-2 w-3.5 h-3.5 rounded-full bg-gray-300"></div>
               <div className="absolute bottom-2 left-1 w-6 h-5 bg-gray-300 rounded-t-lg"></div>
               
               <div className="absolute top-1 right-2 w-3.5 h-3.5 rounded-full bg-[#0052FF]"></div>
               <div className="absolute bottom-2 right-1 w-6 h-5 bg-[#0052FF] rounded-t-lg"></div>

               <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-[#F2C94C] w-6 h-6 rounded-full flex items-center justify-center z-10 border-2 border-[#111214]">
                  <div className="w-2.5 h-2.5 rounded-full border-2 border-[#111214]"></div>
               </div>
            </div>
            <div>
              <h2 className="text-[17px] font-semibold text-gray-900 mb-1">Business</h2>
              <p className="text-[#5b616e] text-[15px] leading-snug">Manage teams and portfolios, accept crypto payments, access APIs, and more</p>
            </div>
          </div>

          {/* Developer Account Option */}
          <div className="border border-gray-200 rounded-xl p-6 flex items-start gap-6 cursor-pointer hover:border-gray-900 transition-colors shadow-sm hover:shadow-md">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center relative">
               {/* Simplified Developer Icon mimicking screenshot */}
               <div className="w-8 h-8 relative transform rotate-45">
                  <div className="absolute inset-0 bg-[#0052FF] opacity-90 rounded-sm"></div>
                  <div className="absolute inset-0 bg-[#111214] scale-90 translate-x-1 -translate-y-1 rounded-sm"></div>
                  <div className="absolute inset-0 bg-[#5CE1E6] scale-75 translate-x-3 -translate-y-3 rounded-sm opacity-80"></div>
               </div>
            </div>
            <div>
              <h2 className="text-[17px] font-semibold text-gray-900 mb-1">Developer</h2>
              <p className="text-[#5b616e] text-[15px] leading-snug">Build onchain using developer tooling.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SignUp;
