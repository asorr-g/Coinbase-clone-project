import React from "react";

const searchData = {
  crypto: [
    { name: "Bitcoin", sym: "BTC", rank: "#1", img: "/src/assets/icons/Bitcoin.png", v: "GHS 52.4B vol", m: "GHS 1.4T mcap", p: "GHS 69,104.88", c: "↗ 2.56%", color: "text-[#00d87a]" },
    { name: "Ethereum", sym: "ETH", rank: "#2", img: "/src/assets/icons/Ethereum.png", v: "GHS 24.6B vol", m: "GHS 244.8B mcap", p: "GHS 2,034.67", c: "↗ 3.59%", color: "text-[#00d87a]" },
    { name: "Tether", sym: "USDT", rank: "#3", img: "/src/assets/icons/Coinbase.png", v: "GHS 95.1B vol", m: "GHS 184B mcap", p: "GHS 1.00", c: "↗ 0.02%", color: "text-[#00d87a]" },
  ],
  stocks: [
    { name: "NVIDIA", sym: "NVDA", v: "GHS 178.1M vol", m: "GHS 4.4T mcap", p: "GHS 181.94", c: "↗ 3.97%", color: "text-[#00d87a]" },
    { name: "Apple", sym: "AAPL", v: "GHS 38.2M vol", m: "GHS 3.8T mcap", p: "GHS 259.41", c: "↗ 1.04%", color: "text-[#00d87a]" },
    { name: "Alphabet Inc. Class A", sym: "GOOGL", v: "GHS 29.5M vol", m: "GHS 3.7T mcap", p: "GHS 306.15", c: "↗ 4.98%", color: "text-[#00d87a]" },
  ],
  predictions: [
    { name: "THE PLAYERS Championship Winner?", sub: "Scottie Scheffler", p: "16%", c: "↘ 5", color: "text-red-500", icon: "⛳" },
    { name: "Men's College Basketball Champion", sub: "Duke", p: "24%", c: "↗ 1", color: "text-[#00d87a]", icon: "🏀" },
    { name: "World Baseball Classic Winner?", sub: "United States", p: "47%", c: "↘ 4", color: "text-red-500", icon: "🏆" },
  ],
  perpetuals: [
    { name: "BTC PERP", sym: "CDE", img: "/src/assets/icons/Bitcoin.png", v: "GHS 928.5M vol", m: "0.0012% fund", p: "GHS 69,125.00", c: "↗ 3.32%", color: "text-[#00d87a]" },
    { name: "ETH PERP", sym: "CDE", img: "/src/assets/icons/Ethereum.png", v: "GHS 202.5M vol", m: "0.0014% fund", p: "GHS 2,038.00", c: "↗ 4.35%", color: "text-[#00d87a]" },
    { name: "SOL PERP", sym: "CDE", img: "/src/assets/icons/Solana.png", v: "GHS 42.8M vol", m: "0.001% fund", p: "GHS 86.23", c: "↗ 5.21%", color: "text-[#00d87a]" },
  ],
  futures: [
    { name: "SLVR Futures", sym: "Apr 2026 • CDE", img: "SILVER", v: "GHS 499.1M vol", m: "GHS 13.3K oi", p: "GHS 87.30", c: "↗ 3.01%", color: "text-[#00d87a]", active: true },
    { name: "GLD Futures", sym: "Mar 2026 • CDE", img: "GOLD", v: "GHS 278.5M vol", m: "GHS 9.2K oi", p: "GHS 5,146.30", c: "↗ 0.59%", color: "text-[#00d87a]" },
    { name: "BTC Futures", sym: "Mar 2026 • CDE", img: "/src/assets/icons/Bitcoin.png", v: "GHS 222.3M vol", m: "GHS 43.8K oi", p: "GHS 69,325.00", c: "↗ 3.08%", color: "text-[#00d87a]" },
  ],
};

const tabs = ["Top", "Crypto", "Stocks", "Predictions", "Perpetuals", "Futures"];

export default function SearchDropdown() {
  return (
    <div className="absolute right-0 top-full mt-3 w-[750px] bg-white rounded-[16px] shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-gray-200 overflow-hidden z-50 flex flex-col max-h-[85vh]">
      {/* Header Tabs */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10 shrink-0 overflow-x-auto">
        {tabs.map((tab, idx) => (
          <span
            key={tab}
            className={`px-5 py-2 rounded-full text-[15px] font-semibold cursor-pointer whitespace-nowrap transition ${
              idx === 0
                ? "bg-[#111214] text-white"
                : "bg-[#f3f4f6] text-gray-900 hover:bg-gray-200"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* Scrollable Content */}
      <div className="overflow-y-auto px-4 py-6 flex-1 custom-scrollbar">
        {/* CRYPTO */}
        <div className="mb-8">
          <h4 className="px-2 text-[13px] font-bold text-[#5b616e] mb-2 tracking-wider">
            CRYPTO
          </h4>
          {searchData.crypto.map((i) => (
            <div key={i.sym} className="flex items-center justify-between py-3 px-3 hover:bg-gray-50 rounded-xl cursor-pointer transition">
              <div className="flex items-center gap-4">
                <img src={i.img} className="w-10 h-10 rounded-full object-cover" alt={i.name} />
                <div className="w-[160px]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900 text-[17px] truncate">{i.name}</span>
                    <span className="bg-gray-100 text-gray-500 text-xs px-1.5 py-0.5 rounded font-medium">
                      {i.rank}
                    </span>
                  </div>
                  <span className="text-[#5b616e] text-[15px]">{i.sym}</span>
                </div>
              </div>
              <div className="flex-1 flex items-center justify-between text-right">
                <div className="flex-1 hidden md:block text-left pl-6">
                  <div className="text-gray-900 text-[15px] mb-0.5">{i.v}</div>
                  <div className="text-[#5b616e] text-[15px]">{i.m}</div>
                </div>
                <div className="min-w-[120px]">
                  <div className="text-gray-900 text-[15px] mb-0.5">{i.p}</div>
                  <div className={`text-[15px] font-medium ${i.color}`}>{i.c}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* STOCKS */}
        <div className="mb-8">
          <h4 className="px-2 text-[13px] font-bold text-[#5b616e] mb-2 tracking-wider">
            STOCKS
          </h4>
          {searchData.stocks.map((i) => (
            <div key={i.sym} className="flex items-center justify-between py-3 px-3 hover:bg-gray-50 rounded-xl cursor-pointer transition">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#0052FF]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                    <path d="M22 12A10 10 0 0 0 12 2v10z" />
                  </svg>
                </div>
                <div className="w-[160px]">
                  <div className="font-semibold text-gray-900 text-[17px] truncate pb-0.5">{i.name}</div>
                  <span className="text-[#5b616e] text-[15px]">{i.sym}</span>
                </div>
              </div>
              <div className="flex-1 flex items-center justify-between text-right">
                <div className="flex-1 hidden md:block text-left pl-6">
                  <div className="text-gray-900 text-[15px] mb-0.5">{i.v}</div>
                  <div className="text-[#5b616e] text-[15px]">{i.m}</div>
                </div>
                <div className="min-w-[120px]">
                  <div className="text-gray-900 text-[15px] mb-0.5">{i.p}</div>
                  <div className={`text-[15px] font-medium ${i.color}`}>{i.c}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PREDICTIONS */}
        <div className="mb-8">
          <h4 className="px-2 text-[13px] font-bold text-[#5b616e] mb-2 tracking-wider">
            PREDICTIONS
          </h4>
          {searchData.predictions.map((i) => (
            <div key={i.name} className="flex items-center justify-between py-3 px-3 hover:bg-gray-50 rounded-xl cursor-pointer transition">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-10 h-10 rounded-lg bg-[#f3f4f6] flex items-center justify-center text-xl shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]">
                  {i.icon}
                </div>
                <div className="w-auto flex-1">
                  <div className="font-semibold text-gray-900 text-[16px] pb-0.5">{i.name}</div>
                  <span className="text-[#5b616e] text-[15px]">{i.sub}</span>
                </div>
              </div>
              <div className="min-w-[80px] text-right pl-4">
                <div className="text-gray-900 text-[16px] mb-0.5">{i.p}</div>
                <div className={`text-[15px] font-medium ${i.color}`}>{i.c}</div>
              </div>
            </div>
          ))}
        </div>

        {/* PERPETUALS */}
        <div className="mb-8">
          <h4 className="px-2 text-[13px] font-bold text-[#5b616e] mb-2 tracking-wider">
            PERPETUALS
          </h4>
          {searchData.perpetuals.map((i) => (
            <div key={i.name} className="flex items-center justify-between py-3 px-3 hover:bg-gray-50 rounded-xl cursor-pointer transition">
              <div className="flex items-center gap-4">
                <img src={i.img} className="w-10 h-10 rounded-full object-cover" alt={i.name} />
                <div className="w-[160px]">
                  <div className="font-semibold text-gray-900 text-[17px] pb-0.5">{i.name}</div>
                  <span className="text-[#5b616e] text-[15px]">{i.sym}</span>
                </div>
              </div>
              <div className="flex-1 flex items-center justify-between text-right">
                <div className="flex-1 hidden md:block text-left pl-6">
                  <div className="text-gray-900 text-[15px] mb-0.5">{i.v}</div>
                  <div className="text-[#5b616e] text-[15px]">{i.m}</div>
                </div>
                <div className="min-w-[120px]">
                  <div className="text-gray-900 text-[15px] mb-0.5">{i.p}</div>
                  <div className={`text-[15px] font-medium ${i.color}`}>{i.c}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FUTURES */}
        <div className="mb-2">
          <h4 className="px-2 text-[13px] font-bold text-[#5b616e] mb-2 tracking-wider">
            FUTURES
          </h4>
          {searchData.futures.map((i) => (
            <div
              key={i.name}
              className={`flex items-center justify-between py-3 px-3 rounded-xl cursor-pointer transition ${
                i.active ? "bg-[#f5f5f5]" : "hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center gap-4">
                {i.img === "SILVER" ? (
                  <div className="w-10 h-10 rounded-full bg-[#9ca3af] flex items-center justify-center text-white shadow-sm overflow-hidden p-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 11l4 6H8l4-6zM8 5h8l2 4H6l2-4z" />
                    </svg>
                  </div>
                ) : i.img === "GOLD" ? (
                  <div className="w-10 h-10 rounded-full bg-[#f59e0b] flex items-center justify-center text-white shadow-sm overflow-hidden p-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 11l4 6H8l4-6zM8 5h8l2 4H6l2-4z" />
                    </svg>
                  </div>
                ) : (
                  <img src={i.img} className="w-10 h-10 rounded-full object-cover" alt={i.name} />
                )}
                <div className="w-[160px]">
                  <div className="font-semibold text-gray-900 text-[17px] pb-0.5 truncate">
                    {i.name}
                  </div>
                  <span className="text-[#5b616e] text-[15px]">{i.sym}</span>
                </div>
              </div>
              <div className="flex-1 flex items-center justify-between text-right">
                <div className="flex-1 hidden md:block text-left pl-6">
                  <div className="text-gray-900 text-[15px] mb-0.5">{i.v}</div>
                  <div className="text-[#5b616e] text-[15px]">{i.m}</div>
                </div>
                <div className="min-w-[120px]">
                  <div className="text-gray-900 text-[15px] mb-0.5">{i.p}</div>
                  <div className={`text-[15px] font-medium ${i.color}`}>{i.c}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
