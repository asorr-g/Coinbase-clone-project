import { useState } from "react";
import { Link } from "react-router-dom";

const cryptos = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    icon: "/src/assets/icons/Bitcoin.png",
    price: "GHS 732,554.40",
    change: "↗ 5.9%",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    icon: "/src/assets/icons/Ethereum.png",
    price: "GHS 21,355.52",
    change: "↗ 6.25%",
  },
  {
    name: "Tether",
    symbol: "USDT",
    icon: "/src/assets/icons/Chainlink.png",
    price: "GHS 10.77",
    change: "↗ 0.02%",
  },
  {
    name: "BNB",
    symbol: "BNB",
    icon: "/src/assets/icons/Bitcoin.png",
    price: "GHS 6,753.10",
    change: "↗ 3.55%",
  },
  {
    name: "XRP",
    symbol: "XRP",
    icon: "/src/assets/icons/Cardano.png",
    price: "GHS 14.70",
    change: "↗ 3.85%",
  },
  {
    name: "USDC",
    symbol: "USDC",
    icon: "/src/assets/icons/Ethereum.png",
    price: "GHS 10.77",
    change: "--",
  },
];

function Home() {
  const [email, setEmail] = useState("");

  return (
    <main className="bg-white">
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center flex-1">
          <img
            src="/src/assets/images/hero-phone.png"
            alt="Coinbase App"
            className="w-full max-w-[600px] object-contain rounded-[40px] md:scale-110 drop-shadow-lg"
          />
        </div>
        <div className="pl-4">
          <h1 className="text-[64px] font-bold text-gray-900 mb-6 leading-[1.1] tracking-[-0.02em]">
            The future of <br/> finance is here.
          </h1>
          <p className="text-gray-900 font-medium mb-8 text-[20px]">
            Trade crypto and more on a platform you can trust.
          </p>
          <div className="flex gap-3 max-w-[420px]">
            <input
              type="email"
              placeholder="satoshi@nakamoto.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 border border-gray-300 rounded-full px-5 py-4 focus:outline-none focus:border-blue-600 text-[15px]"
            />
            <Link
              to="/signup"
              className="text-white px-8 py-4 rounded-full font-semibold whitespace-nowrap bg-[#0052FF] hover:bg-blue-700 transition"
            >
              Sign up
            </Link>
          </div>
        </div>
      </section>



      {/* Explore Crypto Section */}
      <section className="bg-[#f5f5f5] py-24 px-6 relative w-full overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="pl-4">
            <h2 className="text-[40px] font-bold text-gray-900 mb-4 leading-tight tracking-[-0.01em]">
              Explore crypto like Bitcoin, Ethereum, and Dogecoin.
            </h2>
            <p className="text-[#5b616e] mb-8 text-[18px]">
              Simply and securely buy, sell, and manage hundreds of
              cryptocurrencies.
            </p>
            <Link
              to="/explore"
              className="text-white px-8 py-3 rounded-full font-semibold inline-block transition hover:opacity-90"
              style={{ backgroundColor: "#000000" }}
            >
              See more assets
            </Link>
          </div>
          <div className="bg-[#111214] rounded-[24px] p-8 shadow-xl max-w-[500px] w-full ml-auto overflow-hidden relative">
            <div className="flex gap-6 mb-8 mt-2">
               <span className="bg-gray-800 text-white px-4 py-1.5 rounded-full text-sm font-semibold cursor-pointer">
                 Tradable
               </span>
               <span className="text-[#8a919e] text-sm py-1.5 font-semibold cursor-pointer hover:text-white transition">Top gainers</span>
               <span className="text-[#8a919e] text-sm py-1.5 font-semibold cursor-pointer hover:text-white transition">New on Coinbase</span>
             </div>
            {cryptos.map((crypto, index) => (
              <div
                key={crypto.symbol}
                className={`flex items-center justify-between py-4 ${index !== cryptos.length - 1 ? 'border-b border-[#2b2b2b]' : ''} hover:bg-white/5 px-2 -mx-2 rounded-lg transition cursor-pointer`}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={crypto.icon}
                    alt={crypto.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-white font-medium text-[17px]">{crypto.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-white text-[15px] mb-0.5">{crypto.price}</p>
                  <p className={crypto.change === "--" ? "text-gray-500 text-[13px]" : "text-[#00d87a] text-[13px] font-medium"}>{crypto.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Trading Section */}
      <section className="bg-white py-24 px-6 relative w-full overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="rounded-[24px] overflow-hidden shadow-2xl bg-black flex items-center justify-center p-4">
            <img
              src="/src/assets/images/trading.png"
              alt="Advanced Trading"
              className="w-full h-auto object-cover rounded-xl"
            />
          </div>
          <div className="pl-8">
            <h2 className="text-[40px] font-bold text-gray-900 mb-4 leading-tight tracking-[-0.01em]">
              Powerful tools, designed for the advanced trader.
            </h2>
            <p className="text-[#5b616e] mb-8 text-[18px]">
              Powerful analytical tools with the safety and security of Coinbase
              deliver the ultimate trading experience.
            </p>
            <button
              className="text-white px-8 py-3 rounded-full font-semibold transition hover:opacity-90"
              style={{ backgroundColor: "#000000" }}
            >
              Trade now
            </button>
          </div>
        </div>
      </section>

      {/* Coinbase One Section */}
      <section className="bg-[#f5f5f5] py-24 px-6 relative w-full overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="pr-8">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#5b616e] mb-4">
              <img src="/src/assets/icons/i.coinbase1.png" alt="Coinbase One" className="w-[18px] h-[18px]" onError={(e) => { e.target.style.display = 'none'; }} />
              COINBASE ONE
            </span>
            <h2 className="text-[40px] font-bold text-gray-900 mb-4 leading-tight tracking-[-0.01em]">
              Zero trading fees, more rewards.
            </h2>
            <p className="text-[#5b616e] mb-8 text-[18px]">
              Get more out of crypto with one membership: zero trading fees,
              boosted rewards, priority support, and more.
            </p>
            <button
              className="text-white px-8 py-3 rounded-full font-semibold transition hover:opacity-90"
              style={{ backgroundColor: "#000000" }}
            >
              Start free trial
            </button>
          </div>
          <div className="bg-[#f5f5f5] rounded-[32px] overflow-hidden flex justify-center items-center">
            <img
              src="/src/assets/images/free-trial.png"
              alt="Coinbase One"
              className="w-full max-w-[440px] drop-shadow-sm rounded-[32px]"
            />
          </div>
        </div>
      </section>

      {/* Base App Section */}
      <section className="bg-white py-24 px-6 relative w-full overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="bg-[#f5f5f5] rounded-[32px] overflow-hidden shadow-sm flex items-center justify-center">
            <img
              src="/src/assets/images/base-app.png"
              alt="Base App"
              className="w-full max-w-[440px] rounded-[32px]"
            />
          </div>
          <div className="pl-8">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#5b616e] mb-4">
              <svg width="18" height="18" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="20" fill="#0052FF" />
              </svg>
              BASE APP
            </span>
            <h2 className="text-[40px] font-bold text-gray-900 mb-4 leading-tight tracking-[-0.01em]">
              Countless ways to earn crypto with the Base App.
            </h2>
            <p className="text-[#5b616e] mb-8 text-[18px]">
              An everything app to trade, create, discover, and chat, all in one
              place.
            </p>
            <Link
              to="/learn"
              className="text-white px-8 py-3 rounded-full font-semibold inline-block transition hover:opacity-90"
              style={{ backgroundColor: "#000000" }}
            >
              Learn more
            </Link>
          </div>
        </div>
      </section>

      {/* Learn Basics Section */}
      <section className="bg-[#f5f5f5] py-24 px-6 relative w-full overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-start">
            <h2 className="text-[40px] font-bold text-gray-900 leading-tight tracking-[-0.01em]">
              New to crypto? <br/> Learn some crypto basics
            </h2>
            <div className="md:pl-16">
              <p className="text-[#5b616e] mb-6 text-[18px]">
                Beginner guides, practical tips, and market updates for
                first-timers, experienced investors, and everyone in between
              </p>
              <Link
                to="/learn"
                className="text-white px-8 py-3 rounded-full font-semibold inline-block transition hover:opacity-90"
                style={{ backgroundColor: "#000000" }}
              >
                Read More
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="cursor-pointer group">
              <div className="h-[200px] rounded-[16px] overflow-hidden mb-6 relative">
                <img
                  src="/src/assets/images/learn-usdc.png"
                  alt="USDC"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <h3 className="font-bold text-gray-900 text-[20px] mb-3 leading-snug">
                USDC: The digital dollar for the global crypto economy
              </h3>
              <p className="text-[#5b616e] text-[15px] leading-relaxed">
                Coinbase believes crypto will be part of the solution for
                creating an open financial system...
              </p>
            </div>
            <div className="cursor-pointer group">
              <div className="h-[200px] rounded-[16px] overflow-hidden mb-6 relative">
                <img
                  src="/src/assets/images/learn-bankaccount.png"
                  alt="Bank"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <h3 className="font-bold text-gray-900 text-[20px] mb-3 leading-snug">
                Can crypto really replace your bank account?
              </h3>
              <p className="text-[#5b616e] text-[15px] leading-relaxed">
                If you're a big enough fan of crypto, you've probably heard the
                phrase "be your own bank"...
              </p>
            </div>
            <div className="cursor-pointer group">
              <div className="h-[200px] rounded-[16px] overflow-hidden mb-6 relative">
                <img
                  src="/src/assets/images/learn-invest.png"
                  alt="Invest"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <h3 className="font-bold text-gray-900 text-[20px] mb-3 leading-snug">
                When is the best time to invest in crypto?
              </h3>
              <p className="text-[#5b616e] text-[15px] leading-relaxed">
                Cryptocurrencies like Bitcoin can experience daily price
                volatility...
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="bg-white py-32 px-6 relative w-full overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="w-full md:w-1/2 flex flex-col items-start pr-0 md:pr-12">
            <h2 className="text-[64px] font-bold text-gray-900 mb-4 leading-[1.1] tracking-[-0.02em]">
              Take control <br/> of your money
            </h2>
            <p className="text-[#5b616e] font-medium mb-8 text-[20px]">
              Start your portfolio today and discover crypto
            </p>
            <div className="flex gap-3 w-full max-w-[420px]">
              <input
                type="email"
                placeholder="satoshi@nakamoto.com"
                className="flex-1 border border-gray-300 rounded-full px-5 py-4 focus:outline-none focus:border-blue-600 text-[15px]"
              />
              <Link
                to="/signup"
                className="text-white px-8 py-4 rounded-full font-semibold whitespace-nowrap bg-[#0052FF] hover:bg-blue-700 transition"
              >
                Sign up
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-16 md:mt-0">
             <img src="/src/assets/images/cta-logos.png" alt="Logos pattern" className="w-full max-w-[460px]" />
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="text-center text-gray-400 text-xs px-6 pb-8 max-w-3xl mx-auto">
        <p className="mb-2">
          DEX trading is offered by Coinbase Bermuda Technologies Ltd.
        </p>
        <p>
          Products and features may not be available in all regions. Information
          is for informational purposes only, and is not (i) an offer, or
          solicitation of an offer, to invest in, or to buy or sell, any
          interests or shares, or to participate in any investment or trading
          strategy or (ii) intended to provide accounting, legal, or tax advice,
          or investment recommendations. Trading cryptocurrency comes with risk.
        </p>
      </div>
    </main>
  );
}

export default Home;
