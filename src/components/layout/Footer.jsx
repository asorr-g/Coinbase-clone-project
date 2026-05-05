function Footer() {
  const columns = [
    {
      title: "Company",
      links: [
        "About",
        "Careers",
        "Affiliates",
        "Blog",
        "Press",
        "Security",
        "Investors",
        "Vendors",
        "Legal & privacy",
        "Cookie policy",
        "Cookie preferences",
        "Digital Asset Disclosures",
      ],
    },
    {
      title: "Learn",
      links: [
        "Explore",
        "Market statistics",
        "Coinbase Bytes newsletter",
        "Crypto basics",
        "Tips & tutorials",
        "Crypto glossary",
        "Market updates",
        "What is Bitcoin?",
        "What is crypto?",
        "What is a blockchain?",
        "How to set up a crypto wallet?",
        "How to send crypto?",
        "Taxes",
      ],
    },
    {
      title: "Individuals",
      links: [
        "Buy & sell",
        "Earn free crypto",
        "Base App",
        "Coinbase One",
        "Debit Card",
      ],
      extra: [
        {
          title: "Businesses",
          links: [
            "Asset Listings",
            "Coinbase Business",
            "Payments",
            "Commerce",
            "Token Manager",
          ],
        },
        {
          title: "Institutions",
          links: [
            "Prime",
            "Staking",
            "Exchange",
            "International Exchange",
            "Derivatives Exchange",
            "Verified Pools",
          ],
        },
      ],
    },
    {
      title: "Developers",
      links: [
        "Developer Platform",
        "Base",
        "Server Wallets",
        "Embedded Wallets",
        "Base Accounts (Smart Wallets)",
        "Onramp & Offramp",
        "x402",
        "Trade API",
        "Paymaster",
        "OnchainKit",
        "Data API",
        "Verifications",
        "Node",
        "AgentKit",
        "Staking",
        "Faucet",
        "Exchange API",
        "International Exchange API",
        "Prime API",
        "Derivatives API",
      ],
    },
    {
      title: "Support",
      links: [
        "Help center",
        "Contact us",
        "Create account",
        "ID verification",
        "Account information",
        "Payment methods",
        "Account access",
        "Supported crypto",
        "Status",
      ],
      extra: [
        {
          title: "Asset prices",
          links: [
            "Bitcoin price",
            "Ethereum price",
            "Solana price",
            "XRP price",
          ],
        },
        {
          title: "Stock prices",
          links: [
            "NVIDIA price",
            "Apple price",
            "Microsoft price",
            "Amazon price",
          ],
        },
      ],
    },
  ];

  return (
    <footer className="bg-[#f5f5f5] border-t border-gray-200 px-6 py-24">
      <div className="max-w-[1400px] mx-auto">
        {/* Logo */}
        <div className="mb-12">
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="20" fill="#0052FF" />
            <path
              d="M20 8C13.373 8 8 13.373 8 20C8 26.627 13.373 32 20 32C25.822 32 30.704 27.969 31.747 22.5H25.4C24.478 25.107 22.444 27 20 27C16.686 27 14 23.866 14 20C14 16.134 16.686 13 20 13C22.444 13 24.478 14.893 25.4 17.5H31.747C30.704 12.031 25.822 8 20 8Z"
              fill="white"
            />
          </svg>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-x-4 gap-y-12 mb-16">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold text-gray-900 mb-4 text-[15px]">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li
                    key={link}
                    className="text-[#5b616e] text-[15px] hover:text-[#0052FF] cursor-pointer transition"
                  >
                    {link}
                  </li>
                ))}
              </ul>
              {col.extra &&
                col.extra.map((section) => (
                  <div key={section.title} className="mt-8">
                    <h3 className="font-semibold text-gray-900 mb-4 text-[15px]">
                      {section.title}
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {section.links.map((link) => (
                        <li
                          key={link}
                          className="text-[#5b616e] text-[15px] hover:text-[#0052FF] cursor-pointer transition"
                        >
                          {link}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          ))}
        </div>

        {/* Social Icons & Bottom Area Container */}
        <div className="flex flex-col gap-8 pt-8 relative">
           {/* Top Border */}
           <div className="absolute top-0 left-0 right-0 h-px bg-gray-200 w-full" />
           
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              {/* Social Icons */}
              <div className="flex gap-6">
                {["𝕏", "in", "📷", "♪"].map((icon) => (
                  <span
                    key={icon}
                    className="text-[#5b616e] hover:text-gray-900 cursor-pointer text-[22px] transition"
                  >
                    {icon}
                  </span>
                ))}
              </div>

              {/* Legal Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-[#5b616e]">
                <span>© 2026 Coinbase</span>
                <span className="hover:text-[#0052FF] cursor-pointer transition">Privacy</span>
                <span className="hover:text-[#0052FF] cursor-pointer transition">Terms & Conditions</span>
              </div>
           </div>
           
           <div className="mt-8 bg-gray-100 p-4 rounded-xl text-center text-gray-500 text-sm border border-gray-200">
             <strong>Disclaimer:</strong> This is a student demo project built for educational purposes. It is not affiliated with Coinbase. <strong>Please do not enter any real personal information, real passwords, or real financial data.</strong>
           </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
