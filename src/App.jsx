import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Sidebar from "./components/layout/Sidebar";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import AssetDetail from "./pages/AssetDetail";
import Learn from "./pages/Learn";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";


const WarningBanner = () => (
  <div className="bg-yellow-400 text-yellow-900 px-4 py-2 text-center text-sm font-bold z-[9999] relative">
    STUDENT PROJECT: This is a demo application and is not affiliated with Coinbase in any way.
  </div>
);

// Create a layout component to use hooks
function Layout({ children }) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isAuthPage = location.pathname === "/signin" || location.pathname === "/signup" || location.pathname === "/profile";

  // Auth pages (like Sign Up) have their own pure layout without Navbar/Footer/Sidebar
  if (isAuthPage) {
    return <>{children}</>;
  }

  // Hide the sidebar and its space-reserving flex layout on the home page entirely.
  // The home layout is just a clean, centered layout with the main content.
  if (isHomePage) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 w-full mt-[73px]">
          {children}
        </main>
        <Footer />
      </div>
    );
  }

  // Other pages (Explore, etc) still get the sidebar flex layout
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1 mt-[73px]">
        <Sidebar className="fixed inset-y-0 left-0 top-[73px] w-64 bg-white border-r border-gray-100 z-30" />
        <div className="flex-1 ml-64 p-8">
          {children}
          <Footer />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <WarningBanner />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/asset/:id" element={<AssetDetail />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
