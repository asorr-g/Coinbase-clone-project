import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API_URL from "../api";
import AddCryptoModal from "../components/crypto/AddCryptoModal";

const Sparkline = ({ color }) => (
  <svg width="60" height="20" viewBox="0 0 60 20" fill="none" className="block max-w-[60px]">
    <path
      d="M 5 15 Q 15 5, 25 10 T 45 8 T 55 12"
      stroke={color}
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
);

function Explore() {
  const [tableData, setTableData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchCryptos = () => {
    fetch(`${API_URL}/crypto`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTableData(data);
        } else {
          setTableData([]);
          console.error("Backend returned non-array data:", data);
        }
      })
      .catch(err => {
        setTableData([]);
        console.error("Failed to fetch cryptos:", err);
      });
  };

  useEffect(() => {
    fetchCryptos();
  }, []);

  return (
    <main className="bg-white min-h-screen">
       <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
         {/* Main Column */}
         <div className="lg:col-span-2">
            
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
               <div>
                  <h1 className="text-[32px] font-bold text-gray-900 mb-1 tracking-tight">Explore crypto</h1>
                  <p className="text-gray-500 text-sm">Coinbase 50 Index is down <span className="text-gray-900">↘ 0.87% (24m)</span> <span className="text-gray-400">ⓘ</span></p>
               </div>
               <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
                  <input type="text" placeholder="Search for an asset" className="bg-gray-100 rounded-full pl-11 pr-4 py-3 border-none focus:ring-0 w-72 text-sm text-gray-900 placeholder-gray-500 font-medium" />
               </div>
            </div>

            {/* Market stats */}
            <div className="mb-10">
               <div className="flex justify-between items-center mb-2">
                  <h2 className="text-xl font-bold text-gray-900 tracking-tight">Market stats</h2>
                  <div className="flex gap-4">
                     <button className="text-gray-300">←</button>
                     <button className="text-gray-900">→</button>
                  </div>
               </div>
               <p className="text-gray-500 text-[13px] mb-4 max-w-2xl leading-relaxed">
                  The overall crypto market is standing this week. As of today, the total crypto market capitalization is 25.99 trillion, representing a 0.38% decrease from last week.{' '}
                  <span className="text-blue-600 cursor-pointer">Read more</span>
               </p>
               <div className="grid grid-cols-3 gap-4">
                  <div className="bg-[#f5f8ff] rounded-[20px] p-5">
                     <p className="text-gray-500 text-xs mb-1.5 font-medium">Total market cap</p>
                     <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900 text-[15px]">GHS 25.09T</p>
                        <span className="text-red-500 text-sm font-medium flex items-center">↘ 0.76%</span>
                     </div>
                     <div className="mt-4"><Sparkline color="#ef4444" /></div>
                  </div>
                  <div className="bg-[#f5f8ff] rounded-[20px] p-5">
                     <p className="text-gray-500 text-xs mb-1.5 font-medium">Trade volume</p>
                     <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900 text-[15px]">GHS 1.52T</p>
                        <span className="text-green-500 text-sm font-medium flex items-center">↗ 48.62%</span>
                     </div>
                     <div className="mt-4"><Sparkline color="#22c55e" /></div>
                  </div>
                  <div className="bg-[#f5f8ff] rounded-[20px] p-5">
                     <p className="text-gray-500 text-xs mb-1.5 font-medium">Buy/sell ratio</p>
                     <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900 text-[15px]">GHS 0.27</p>
                        <span className="text-green-500 text-sm font-medium flex items-center">↗ 3.99%</span>
                     </div>
                     <div className="mt-4"><Sparkline color="#22c55e" /></div>
                  </div>
               </div>
            </div>

            {/* Crypto market prices */}
            <div>
               <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center gap-3">
                   <h2 className="text-xl font-bold text-gray-900 tracking-tight">Crypto market prices</h2>
                   <span className="bg-gray-50 text-gray-500 text-[11px] px-2.5 py-1 rounded-full font-medium">10,507 assets</span>
                 </div>
                 <button 
                   onClick={() => setIsModalOpen(true)}
                   className="flex items-center gap-2 bg-[#0052FF] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition shadow-sm"
                 >
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                     <line x1="12" y1="5" x2="12" y2="19"></line>
                     <line x1="5" y1="12" x2="19" y2="12"></line>
                   </svg>
                   Add Asset
                 </button>
               </div>
               <p className="text-gray-500 text-[13px] mb-4 max-w-2xl leading-relaxed">
                  The overall crypto market is standing this week. As of today, the total crypto market capitalization is 25.99 trillion, representing a 0.38% decrease from last week.{' '}
                  <span className="text-blue-600 cursor-pointer">Read more</span>
               </p>
               
               {/* Filters */}
               <div className="flex gap-2 mb-6">
                  <button className="bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-full px-4 py-2 text-sm font-medium flex items-center gap-2 transition">
                     <span className="text-gray-500">🌐</span> All assets 
                     <span className="text-gray-400 ml-1">⌄</span>
                  </button>
                  <button className="border border-gray-200 hover:bg-gray-50 text-gray-900 rounded-full px-4 py-2 text-sm font-medium flex items-center gap-2 transition">
                     1D <span className="text-gray-400 ml-1">⌄</span>
                  </button>
                  <button className="border border-gray-200 hover:bg-gray-50 text-gray-900 rounded-full px-4 py-2 text-sm font-medium flex items-center gap-2 transition">
                     GHS <span className="text-gray-400 ml-1">⌄</span>
                  </button>
                  <button className="border border-gray-200 hover:bg-gray-50 text-gray-900 rounded-full px-4 py-2 text-sm font-medium flex items-center gap-2 transition">
                     10 rows <span className="text-gray-400 ml-1">⌄</span>
                  </button>
               </div>

               {/* Table */}
               <div className="w-full relative overflow-x-auto pb-4">
                  <div className="min-w-[1000px]">
                     <div className="grid grid-cols-[auto_2fr_1.5fr_1fr_1fr_1.5fr_1.5fr_1fr] text-[13px] text-gray-500 font-medium py-3 border-b border-gray-200 items-center">
                        <span className="w-8 flex justify-center text-gray-300"></span>
                        <span className="flex items-center gap-1 cursor-pointer">Asset <span className="text-[10px]">↕</span></span>
                        <span className="flex items-center gap-1 cursor-pointer">Market price <span className="text-[10px]">↕</span></span>
                        <span className="flex items-center gap-1">Chart</span>
                        <span className="flex items-center gap-1 text-blue-600 cursor-pointer">Change <span className="text-[10px]">↕</span></span>
                        <span className="flex items-center gap-1 cursor-pointer text-blue-600">Mkt cap <span className="text-[10px] text-gray-400">↕</span></span>
                        <span className="flex items-center gap-1 cursor-pointer">Volume <span className="text-[10px]">↕</span></span>
                        <span className="text-center">Actions</span>
                     </div>

                     {tableData.map((crypto, i) => {
                        const isPositive = crypto.change24h > 0;
                        const isZero = crypto.change24h === 0;
                        
                        return (
                           <div key={crypto._id || crypto.id || i} className="grid grid-cols-[auto_2fr_1.5fr_1fr_1fr_1.5fr_1.5fr_1fr] py-[18px] border-b border-gray-100 items-center hover:bg-gray-50 transition cursor-pointer">
                              <div className="w-8 flex justify-center text-gray-300">☆</div>
                              <div className="flex items-center gap-3">
                                 <img
                                   src={crypto.image}
                                   alt={crypto.name}
                                   className="w-8 h-8 rounded-full bg-blue-50 object-cover"
                                   onError={(e) => { e.target.src = '/src/assets/icons/Bitcoin.png'; }}
                                 />
                                 <div>
                                    <p className="font-semibold text-gray-900 text-sm flex items-center gap-1">
                                       {crypto.name}
                                    </p>
                                    <p className="text-gray-500 text-sm flex items-center gap-1">
                                       {crypto.symbol}
                                       {crypto.subLabel && (
                                          <>
                                             <span className="text-gray-300 mx-1">•</span>
                                             <span className="text-green-600 text-xs bg-green-50 px-1.5 py-0.5 rounded-sm font-medium">{crypto.subLabel}</span>
                                          </>
                                       )}
                                    </p>
                                 </div>
                              </div>
                              <div className="font-medium text-gray-900 text-sm">GHS {crypto.price?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                              <div><Sparkline color={isPositive || isZero ? (isZero ? "#3b82f6" : "#22c55e") : "#ef4444"} /></div>
                              <div className={`font-medium text-sm flex items-center gap-1 ${isZero ? "text-gray-900" : (isPositive ? "text-green-500" : "text-red-500")}`}>
                                 {!isZero && <span>{isPositive ? "↗" : "↘"}</span>}
                                 {Math.abs(crypto.change24h || 0).toFixed(2)}%
                              </div>
                              <div className="text-gray-900 text-sm font-medium">GHS {crypto.mktCap || "1.0T"}</div>
                              <div className="text-gray-900 text-sm font-medium">GHS {crypto.volume || "10.0B"}</div>
                              <div className="flex justify-center">
                                 <button className="bg-[#0052FF] text-white px-5 py-1.5 rounded-[20px] text-sm font-semibold hover:bg-blue-700 transition">Trade</button>
                              </div>
                           </div>
                        )
                     })}
                  </div>
               </div>

               {/* Pagination */}
               <div className="flex flex-col items-center justify-center mt-8 text-sm">
                  <div className="flex items-center gap-4 mb-2">
                     <button className="text-gray-300">⟨</button>
                     <button className="w-8 h-8 rounded-full bg-blue-600 text-white font-medium flex items-center justify-center">1</button>
                     <button className="w-8 h-8 rounded-full text-gray-600 font-medium hover:bg-gray-100 flex items-center justify-center">2</button>
                     <button className="w-8 h-8 rounded-full text-gray-600 font-medium hover:bg-gray-100 flex items-center justify-center">3</button>
                     <span className="text-gray-400">...</span>
                     <button className="h-8 rounded-full text-gray-600 font-medium hover:bg-gray-100 px-2 flex items-center justify-center">1,051</button>
                     <button className="text-gray-600">⟩</button>
                  </div>
                  <p className="text-gray-400 text-[11px]">1-10 of 10,507 assets</p>
               </div>
            </div>
         </div>

         {/* Right Column */}
         <div className="lg:col-span-1 pt-12">
            
            <div className="bg-[#0052FF] rounded-[24px] p-6 text-white mb-8 relative overflow-hidden">
               <span className="bg-white/20 px-3 py-1 rounded text-xs font-semibold mb-6 inline-block">Get started</span>
               <h3 className="text-2xl font-bold mb-8 pr-12 leading-tight">Create your account today</h3>
               <button className="bg-white text-gray-900 font-bold px-5 py-3 rounded-full text-sm">Sign up</button>
               
               {/* Decorative circle */}
               <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-blue-500/30 flex items-center justify-center">
                  <span className="text-yellow-400 text-2xl">✨</span>
               </div>
            </div>

            <div className="mb-8">
               <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-gray-900 text-lg">Top movers</h3>
                  <div className="flex gap-4">
                     <button className="text-gray-300">←</button>
                     <button className="text-gray-900">→</button>
                  </div>
               </div>
               <p className="text-xs text-gray-500 mb-4 font-medium">24hr change</p>
               <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#f5f8ff] p-4 rounded-2xl hover:bg-blue-50 transition cursor-pointer">
                     <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mb-3">
                        <span className="text-green-600 text-xs font-bold">ALEX</span>
                     </div>
                     <p className="font-bold text-gray-900 text-[15px] mb-1">ALEX</p>
                     <p className="text-green-500 text-sm font-medium flex items-center gap-1">↗ 20.17%</p>
                     <p className="text-[13px] text-gray-500 mt-1">GHS 34.23</p>
                  </div>
                  <div className="bg-[#f5f8ff] p-4 rounded-2xl hover:bg-blue-50 transition cursor-pointer">
                     <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center mb-3">
                        <span className="text-pink-600 text-[10px] font-bold">PARP</span>
                     </div>
                     <p className="font-bold text-gray-900 text-[15px] mb-1">PARP</p>
                     <p className="text-red-500 text-sm font-medium flex items-center gap-1">↙ 19.38%</p>
                     <p className="text-[13px] text-gray-500 mt-1">GHS 0.46</p>
                  </div>
               </div>
            </div>

            <div className="mb-8 border-t border-gray-100 pt-8">
               <div className="flex justify-between items-center mb-5">
                  <h3 className="font-bold text-gray-900 text-lg">New on Coinbase</h3>
                  <div className="flex gap-4">
                     <button className="text-gray-300">←</button>
                     <button className="text-gray-900">→</button>
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#f5f8ff] p-4 rounded-2xl flex flex-col items-start hover:bg-blue-50 transition cursor-pointer">
                     <div className="w-8 h-8 rounded-full bg-green-800 flex items-center justify-center mb-3">
                        <span className="text-white text-xs">H</span>
                     </div>
                     <p className="font-bold text-gray-900 text-[15px] mb-0.5">HYPE</p>
                     <p className="text-[13px] text-gray-600 mb-2">Hyperliquid</p>
                     <p className="text-[11px] text-gray-500 font-medium">Added Feb 5</p>
                  </div>
                  <div className="bg-[#f5f8ff] p-4 rounded-2xl flex flex-col items-start hover:bg-blue-50 transition cursor-pointer">
                     <div className="w-8 h-8 rounded-full bg-teal-800 flex items-center justify-center mb-3">
                        <span className="text-white text-xs">J</span>
                     </div>
                     <p className="font-bold text-gray-900 text-[15px] mb-0.5">JUPITER</p>
                     <p className="text-[13px] text-gray-600 mb-2">Jupiter</p>
                     <p className="text-[11px] text-gray-500 font-medium">Added Dec 9</p>
                  </div>
               </div>
            </div>
            
            <div className="flex gap-4 border-b border-gray-100 pb-8 mt-12">
               <a href="#" className="text-sm font-semibold text-gray-500 hover:text-gray-900">About</a>
               <a href="#" className="text-sm font-semibold text-gray-500 hover:text-gray-900">Careers</a>
               <a href="#" className="text-sm font-semibold text-gray-500 hover:text-gray-900">Affiliates</a>
               <a href="#" className="text-sm font-semibold text-gray-500 hover:text-gray-900">Support</a>
            </div>

         </div>
       </div>

       {/* Add Asset Modal */}
       <AddCryptoModal 
         isOpen={isModalOpen} 
         onClose={() => setIsModalOpen(false)} 
         onAssetAdded={fetchCryptos}
       />

       {/* Bottom Full-width CTA */}
       <div className="bg-[#0052FF] w-full py-16 flex items-center justify-center overflow-hidden">
          <div className="max-w-7xl mx-auto w-full px-6 flex flex-col md:flex-row justify-between items-center gap-12">
             <div className="max-w-md">
                <h2 className="text-[32px] text-white font-bold mb-8 leading-tight">Create a Coinbase account to trade crypto. It's quick, easy, and secure.</h2>
                <button className="bg-white text-gray-900 font-semibold px-6 py-3.5 rounded-full flex items-center gap-2 hover:bg-gray-50 transition">
                  Start Trading →
                </button>
             </div>
             
             {/* Descriptive geometric graphic illustration */}
             <div className="w-64 h-64 relative bg-blue-500 rounded-lg flex items-end justify-center p-4">
               {/* A very basic CSS graphic representing the lower right graph */}
               <div className="flex items-end gap-2 w-full h-32 border-b-2 border-l-2 border-white/30 pb-2 pl-2">
                 <div className="w-10 bg-red-400 h-16 rounded-t relative">
                   <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-800 rounded-full flex items-center justify-center text-[8px] text-white">x</div>
                 </div>
                 <div className="w-10 bg-blue-400 h-24 rounded-t relative">
                   <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-800 rounded-full flex items-center justify-center text-[8px] text-white">+</div>
                 </div>
                 <div className="w-10 bg-green-400 h-32 rounded-t relative">
                   <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-green-800 rounded-full flex items-center justify-center text-[8px] text-white">^</div>
                 </div>
               </div>
               <div className="absolute top-4 right-4 bg-white/20 p-2 rounded shadow-lg backdrop-blur text-white text-[10px]">
                  <div className="h-1 w-12 bg-white/50 mb-1 rounded"></div>
                  <div className="h-1 w-8 bg-white/50 rounded"></div>
               </div>
             </div>
          </div>
       </div>
    </main>
  );
}

export default Explore;
