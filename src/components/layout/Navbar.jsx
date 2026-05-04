import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import SearchDropdown from "./SearchDropdown";
function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const searchRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-8">
        <Link to="/">
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="20" fill="#1652F0" />
            <path
              d="M20 8C13.373 8 8 13.373 8 20C8 26.627 13.373 32 20 32C25.822 32 30.704 27.969 31.747 22.5H25.4C24.478 25.107 22.444 27 20 27C16.686 27 14 23.866 14 20C14 16.134 16.686 13 20 13C22.444 13 24.478 14.893 25.4 17.5H31.747C30.704 12.031 25.822 8 20 8Z"
              fill="white"
            />
          </svg>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center space-x-1 h-full">
          <Link
            to="/explore"
            className="text-gray-900 font-semibold text-sm px-3 py-2 rounded-full hover:bg-gray-100 transition"
          >
            Cryptocurrencies
          </Link>
          
          {/* Individuals Mega Menu */}
          <div 
            className="h-full py-4 flex items-center"
            onMouseEnter={() => setActiveMenu('individuals')}
            onMouseLeave={() => setActiveMenu(null)}
          >
             <span 
               onClick={() => setActiveMenu(activeMenu === 'individuals' ? null : 'individuals')}
               className="text-gray-900 font-semibold text-sm cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-full transition"
             >
               Individuals
             </span>
             
             {/* Backdrop blur overlay */}
             <div className={`fixed inset-0 top-[73px] bg-black/10 backdrop-blur-sm transition-all duration-300 z-40 ${activeMenu === 'individuals' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}></div>

             {/* Full width Dropdown container */}
             <div className={`fixed left-0 right-0 top-[73px] bg-white border-b border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 z-50 py-10 flex justify-center cursor-default font-normal ${activeMenu === 'individuals' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="w-full max-w-7xl px-6 flex justify-between">
                  <div className="flex-1 grid grid-cols-2 gap-y-8 gap-x-12 pr-16 border-r border-gray-100">
                     {/* Column 1 */}
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.buyandsell.png" alt="Buy and sell" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Buy and sell</p>
                           <p className="text-[13px] text-gray-500">Buy, sell, and use crypto</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.advanced.png" alt="Advanced" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Advanced</p>
                           <p className="text-[13px] text-gray-500">Professional-grade trading tools</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.baseapp.png" alt="Base App" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Base App</p>
                           <p className="text-[13px] text-gray-500 leading-tight">Post, earn, trade, and chat, all in one place</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.earn.png" alt="Earn" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Earn</p>
                           <p className="text-[13px] text-gray-500">Stake your crypto and earn rewards</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.coinbase1.png" alt="Coinbase One" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Coinbase One</p>
                           <p className="text-[13px] text-gray-500">Get zero trading fees and more</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.coinbasewealth.png" alt="Coinbase Wealth" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Coinbase Wealth</p>
                           <p className="text-[13px] text-gray-500 leading-tight">Institutional-grade services for UHNW</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.privateclient.png" alt="Private Client" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Private Client</p>
                           <p className="text-[13px] text-gray-500">For trusts, family offices, UHNWIs</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.creditcard.png" alt="Credit Card" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Credit Card</p>
                           <p className="text-[13px] text-gray-500">Earn up to 4% bitcoin back</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.onchain.png" alt="Onchain" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Onchain</p>
                           <p className="text-[13px] text-gray-500">Dive into the world of onchain apps</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/i.debitcard.png" alt="Debit Card" className="w-8 h-8 object-contain shrink-0" />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Debit Card</p>
                           <p className="text-[13px] text-gray-500">Spend crypto, get crypto back</p>
                        </div>
                     </div>
                  </div>
                  <div className="w-[420px] pl-16">
                     <div className="flex items-start gap-6 cursor-pointer group/card hover:opacity-90 transition">
                        <div className="w-[124px] h-[124px] rounded-[24px] overflow-hidden shrink-0 shadow-sm">
                           <img src="/src/assets/icons/i.bluec.png" alt="System Update" className="w-full h-full object-cover" />
                        </div>
                        <div className="pt-2">
                           <h3 className="text-xl text-gray-900 font-semibold mb-1">System Update 2025</h3>
                           <p className="text-[17px] text-gray-500 mb-3 leading-snug">The next chapter of Coinbase. Live on X 12/17.</p>
                           <span className="font-semibold text-gray-900 underline group-hover/card:text-blue-600">Learn more</span>
                        </div>
                     </div>
                  </div>
                </div>
             </div>
          </div>

          {/* Businesses Mega Menu */}
          <div 
            className="h-full py-4 flex items-center"
            onMouseEnter={() => setActiveMenu('businesses')}
            onMouseLeave={() => setActiveMenu(null)}
          >
             <span 
               onClick={() => setActiveMenu(activeMenu === 'businesses' ? null : 'businesses')}
               className="text-gray-900 font-semibold text-sm cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-full transition"
             >
               Businesses
             </span>
             
             {/* Backdrop blur overlay */}
             <div className={`fixed inset-0 top-[73px] bg-black/10 backdrop-blur-sm transition-all duration-300 z-40 ${activeMenu === 'businesses' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}></div>

             {/* Full width Dropdown container */}
             <div className={`fixed left-0 right-0 top-[73px] bg-white border-b border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 z-50 py-10 flex justify-center cursor-default font-normal ${activeMenu === 'businesses' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="w-full max-w-7xl px-6 flex justify-between">
                  <div className="flex-1 grid grid-cols-2 gap-y-8 gap-x-12 pr-16 border-r border-gray-100">
                     {/* Column 1 */}
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/b.business.png" alt="Business" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/Bitcoin.png'; }} />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Business</p>
                           <p className="text-[13px] text-gray-500">Crypto trading and payments for startups and SMBs</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/b.payments.png" alt="Payments" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/Bitcoin.png'; }} />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Payments</p>
                           <p className="text-[13px] text-gray-500">The stablecoin payments stack for commerce platforms</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/b.assetlistings.png" alt="Asset Listings" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/Bitcoin.png'; }} />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Asset Listings</p>
                           <p className="text-[13px] text-gray-500 leading-tight">List your asset on Coinbase</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                        <img src="/src/assets/icons/b.tokenmanager.png" alt="Token Manager" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/Bitcoin.png'; }} />
                        <div>
                           <p className="font-semibold text-gray-900 mb-0.5">Token Manager</p>
                           <p className="text-[13px] text-gray-500">The platform for token distributions, vesting, and lockups</p>
                        </div>
                     </div>
                  </div>
                  <div className="w-[420px] pl-16">
                     <div className="flex items-start gap-6 cursor-pointer group/card hover:opacity-90 transition">
                        <div className="w-[124px] h-[124px] rounded-[24px] overflow-hidden shrink-0 shadow-sm border border-gray-100">
                           <img src="/src/assets/images/image.png" alt="Commerce Payments" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                        </div>
                        <div className="pt-2">
                           <h3 className="text-xl text-gray-900 font-semibold mb-1">Commerce Payments Protocol</h3>
                           <p className="text-[17px] text-gray-500 mb-3 leading-snug">A new standard for onchain payments.</p>
                           <span className="font-semibold text-gray-900 underline group-hover/card:text-blue-600">Go to Payments</span>
                        </div>
                     </div>
                  </div>
                </div>
             </div>
          </div>
          {/* Institutions Mega Menu */}
          <div 
            className="h-full py-4 flex items-center"
            onMouseEnter={() => setActiveMenu('institutions')}
            onMouseLeave={() => setActiveMenu(null)}
          >
             <span 
               onClick={() => setActiveMenu(activeMenu === 'institutions' ? null : 'institutions')}
               className="text-gray-900 font-semibold text-sm cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-full transition relative"
             >
               Institutions
             </span>
             
             {/* Backdrop blur overlay */}
             <div className={`fixed inset-0 top-[73px] bg-black/10 backdrop-blur-sm transition-all duration-300 z-40 ${activeMenu === 'institutions' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}></div>

             {/* Full width Dropdown container */}
             <div className={`fixed left-0 right-0 top-[73px] bg-white border-b border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 z-50 py-10 flex justify-center cursor-default font-normal ${activeMenu === 'institutions' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="w-full max-w-7xl px-6 flex justify-between">
                  <div className="flex-1 grid grid-cols-2 gap-y-2 gap-x-12 pr-16 border-r border-gray-100">
                     
                     {/* Column 1: Prime */}
                     <div>
                        <div className="flex items-center gap-1 mb-4 px-2">
                           <span className="font-semibold text-gray-900 text-[15px]">Prime</span>
                           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
                              <polyline points="9 18 15 12 9 6"></polyline>
                           </svg>
                        </div>
                        <div className="flex flex-col gap-y-4">
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/TandF.png" alt="Trading and Financing" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.advanced.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Trading and Financing</p>
                                 <p className="text-[13px] text-gray-500">Professional prime brokerage services</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Custody.png" alt="Custody" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.coinbasewealth.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Custody</p>
                                 <p className="text-[13px] text-gray-500">Securely store all your digital assets</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Staking.png" alt="Staking" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.earn.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Staking</p>
                                 <p className="text-[13px] text-gray-500">Explore staking across our products</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Onchain.png" alt="Onchain Wallet" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.onchain.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Onchain Wallet</p>
                                 <p className="text-[13px] text-gray-500">Institutional-grade wallet to get onchain</p>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Column 2: Markets */}
                     <div>
                        <div className="mb-4 px-2">
                           <span className="font-semibold text-gray-900 text-[15px]">Markets</span>
                        </div>
                        <div className="flex flex-col gap-y-4">
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Exchange.png" alt="Exchange" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.buyandsell.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Exchange</p>
                                 <p className="text-[13px] text-gray-500">Spot markets for high-frequency trading</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/IntExchange.png" alt="International Exchange" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.advanced.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">International Exchange</p>
                                 <p className="text-[13px] text-gray-500">Access perpetual futures markets</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/DerExchange.png" alt="Derivatives Exchange" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.advanced.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Derivatives Exchange</p>
                                 <p className="text-[13px] text-gray-500">Trade an accessible futures market</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/VerifiedPools.png" alt="Verified Pools" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/b.assetlistings.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Verified Pools</p>
                                 <p className="text-[13px] text-gray-500">Transparent, verified liquidity pools</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                  
                  <div className="w-[420px] pl-16">
                     <div className="flex items-start gap-6 cursor-pointer group/card hover:opacity-90 transition">
                        <div className="w-[124px] h-[124px] rounded-[24px] overflow-hidden shrink-0 shadow-sm">
                           <img src="/src/assets/images/Institutions.png" alt="Our clients" className="w-full h-full object-cover" onError={(e) => { e.target.src = '/src/assets/icons/i.bluec.png'; }} />
                        </div>
                        <div className="pt-2">
                           <h3 className="text-[22px] text-gray-900 font-normal mb-1">Our clients</h3>
                           <p className="text-[19px] text-[#5b616e] mb-3 leading-snug font-normal">Trusted by institutions and government.</p>
                           <span className="font-semibold text-gray-900 underline group-hover/card:text-blue-600">Learn more</span>
                        </div>
                     </div>
                  </div>
                </div>
             </div>
          </div>
          {/* Developers Mega Menu */}
          <div 
            className="h-full py-4 flex items-center"
            onMouseEnter={() => setActiveMenu('developers')}
            onMouseLeave={() => setActiveMenu(null)}
          >
             <span 
               onClick={() => setActiveMenu(activeMenu === 'developers' ? null : 'developers')}
               className="text-gray-900 font-semibold text-sm cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-full transition relative"
             >
               Developers
             </span>
             
             {/* Backdrop blur overlay */}
             <div className={`fixed inset-0 top-[73px] bg-black/10 backdrop-blur-sm transition-all duration-300 z-40 ${activeMenu === 'developers' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}></div>

             {/* Full width Dropdown container */}
             <div className={`fixed left-0 right-0 top-[73px] bg-white border-b border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 z-50 py-10 flex justify-center cursor-default font-normal ${activeMenu === 'developers' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="w-full max-w-7xl px-6 flex justify-between">
                  <div className="flex-1 grid grid-cols-2 gap-y-2 gap-x-12 pr-16 border-r border-gray-100">
                     
                     {/* Column 1: Coinbase Developer Platform */}
                     <div>
                        <div className="flex items-center gap-1 mb-4 px-2">
                           <span className="font-semibold text-gray-900 text-[15px]">Coinbase Developer Platform</span>
                           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
                              <polyline points="9 18 15 12 9 6"></polyline>
                           </svg>
                        </div>
                        <div className="flex flex-col gap-y-4">
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Payments.png" alt="Payments" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/b.payments.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Payments</p>
                                 <p className="text-[13px] text-gray-500">Fast and global stablecoin payments with a single integration</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/D.Trading.png" alt="Trading" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.advanced.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Trading</p>
                                 <p className="text-[13px] text-gray-500">Launch crypto trading and custody for your users</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Wallets.png" alt="Wallets" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.coinbasewealth.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Wallets</p>
                                 <p className="text-[13px] text-gray-500">Deploy customizable and scalable wallets for your business</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Stablecoins.png" alt="Stablecoins" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.buyandsell.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Stablecoins</p>
                                 <p className="text-[13px] text-gray-500">Access USDC and Coinbase Custom Stablecoins</p>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Column 2: Solutions for any company */}
                     <div>
                        <div className="mb-4 px-2">
                           <span className="font-semibold text-gray-900 text-[15px]">Solutions for any company</span>
                        </div>
                        <div className="flex flex-col gap-y-4">
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/BandB.png" alt="Banks & Brokerages" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.privateclient.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Banks & Brokerages</p>
                                 <p className="text-[13px] text-gray-500 leading-tight">Secure, regulated offerings for retail, private banking, & institutional clients</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Payment firms.png" alt="Payment Firms" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/b.payments.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Payment Firms</p>
                                 <p className="text-[13px] text-gray-500 leading-tight">Near-instant, low-cost, global payment rails for modern providers</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Startups.png" alt="Startups" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/b.business.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Startups</p>
                                 <p className="text-[13px] text-gray-500">Launch your business with the world's leader in crypto</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                  
                  <div className="w-[420px] pl-16">
                     <div className="flex items-start gap-6 cursor-pointer group/card hover:opacity-90 transition">
                        <div className="w-[140px] h-[140px] rounded-[24px] overflow-hidden shrink-0 shadow-sm border border-gray-100">
                           <img src="/src/assets/images/Developers.png" alt="Developer Platform" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                        </div>
                        <div className="pt-2">
                           <h3 className="text-[22px] text-gray-900 font-normal mb-1 leading-tight">
                              World class crypto infrastructure. <span className="text-[#5b616e]">Discover Coinbase's complete crypto-as-a-service platform.</span>
                           </h3>
                           <span className="font-semibold text-gray-900 underline group-hover/card:text-blue-600 mt-2 block">Learn more</span>
                        </div>
                     </div>
                  </div>
                </div>
             </div>
          </div>
          {/* Company Mega Menu */}
          <div 
            className="h-full py-4 flex items-center"
            onMouseEnter={() => setActiveMenu('company')}
            onMouseLeave={() => setActiveMenu(null)}
          >
             <span 
               onClick={() => setActiveMenu(activeMenu === 'company' ? null : 'company')}
               className="text-gray-900 font-semibold text-sm cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-full transition relative"
             >
               Company
             </span>
             
             {/* Backdrop blur overlay */}
             <div className={`fixed inset-0 top-[73px] bg-black/10 backdrop-blur-sm transition-all duration-300 z-40 ${activeMenu === 'company' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}></div>

             {/* Full width Dropdown container */}
             <div className={`fixed left-0 right-0 top-[73px] bg-white border-b border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 z-50 py-10 flex justify-center cursor-default font-normal ${activeMenu === 'company' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="w-full max-w-7xl px-6 flex justify-between">
                  <div className="flex-1 grid grid-cols-2 gap-y-2 gap-x-12 pr-16 border-r border-gray-100">
                     
                     {/* Column 1: About Coinbase */}
                     <div>
                        <div className="flex items-center gap-1 mb-4 px-2">
                           <span className="font-semibold text-gray-900 text-[15px]">About Coinbase</span>
                           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
                              <polyline points="9 18 15 12 9 6"></polyline>
                           </svg>
                        </div>
                        <div className="flex flex-col gap-y-4">
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/About.png" alt="About" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.coinbase1.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">About</p>
                                 <p className="text-[13px] text-gray-500">Learn about our company and mission</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Careers.png" alt="Careers" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/b.business.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Careers</p>
                                 <p className="text-[13px] text-gray-500">Join our mission to increase economic freedom</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Affiliates.png" alt="Affiliates" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/b.payments.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Affiliates</p>
                                 <p className="text-[13px] text-gray-500">Become an affiliate and earn crypto</p>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Column 2: Resources */}
                     <div>
                        <div className="mb-4 px-2">
                           <span className="font-semibold text-gray-900 text-[15px]">Resources</span>
                        </div>
                        <div className="flex flex-col gap-y-4">
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Support.png" alt="Support" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.privateclient.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Support</p>
                                 <p className="text-[13px] text-gray-500 leading-tight">Get answers to your questions and learn more</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Blog.png" alt="Blog" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.advanced.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Blog</p>
                                 <p className="text-[13px] text-gray-500 leading-tight">Get the latest crypto news and product updates</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-4 hover:bg-gray-50 p-3 -m-3 rounded-xl transition cursor-pointer">
                              <img src="/src/assets/images/Security.png" alt="Security" className="w-8 h-8 object-contain shrink-0" onError={(e) => { e.target.src = '/src/assets/icons/i.coinbasewealth.png'; }} />
                              <div>
                                 <p className="font-semibold text-gray-900 mb-0.5">Security</p>
                                 <p className="text-[13px] text-gray-500 border-none m-0 p-0 shadow-none">Learn how we keep your funds and data safe</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                  
                  <div className="w-[420px] pl-16">
                     <div className="flex items-start gap-6 cursor-pointer group/card hover:opacity-90 transition">
                        <div className="w-[140px] h-[140px] rounded-[24px] overflow-hidden shrink-0 shadow-sm border border-gray-100 bg-white flex items-center justify-center p-2">
                           <img src="/src/assets/images/image copy.png" alt="Company" className="w-full h-full object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
                        </div>
                        <div className="pt-2">
                           <h3 className="text-[22px] text-gray-900 font-normal mb-1 leading-tight">
                              Building the cryptoeconomy. <span className="text-[#5b616e]">A more fair, accessible, and transparent financial system.</span>
                           </h3>
                           <span className="font-semibold text-gray-900 underline group-hover/card:text-blue-600 mt-2 block">Read our blog</span>
                        </div>
                     </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">
        <div className="relative" ref={searchRef}>
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={`transition flex items-center justify-center p-2 rounded-full ${isSearchOpen ? 'bg-gray-100 text-[#0052FF]' : 'text-gray-900 hover:bg-gray-100 hover:text-[#0052FF]'}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
          
          {isSearchOpen && <SearchDropdown />}
        </div>
        <button className="text-gray-900 hover:text-blue-600 transition flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
        </button>
        <Link
          to="/signin"
          className="text-gray-900 font-semibold px-4 py-2 hover:text-blue-600 transition text-sm"
        >
          Sign in
        </Link>
        <Link
          to="/signup"
          className="text-white px-4 py-2 rounded-full font-medium text-sm"
          style={{ backgroundColor: "#1652F0" }}
        >
          Sign up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
