import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../api";

function Profile() {
    const [user, setUser] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    navigate("/signin");
                    return;
                }

                const response = await fetch(`${API_URL}/users/profile`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    credentials: "include",
                });

                if (response.status === 401) {
                    localStorage.removeItem("token");
                    navigate("/signin");
                    return;
                }

                const data = await response.json();

                if (response.ok) {
                    setUser(data);
                } else {
                    setError(data.message || "Failed to load profile");
                }
            } catch (err) {
                setError("Failed to connect to server.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await fetch(`${API_URL}/auth/logout`, {
                method: "POST",
                credentials: "include",
            });
        } catch (err) {
            // continue logout even if request fails
        }
        localStorage.removeItem("token");
        navigate("/signin");
    };

    const getInitials = (name) => {
        if (!name) return "?";
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-[#0052FF] border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-500 text-sm font-medium">Loading profile...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center px-6">
                <div className="text-center">
                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-red-500 text-2xl">!</span>
                    </div>
                    <p className="text-red-600 font-medium mb-4">{error}</p>
                    <Link to="/signin" className="text-[#0052FF] font-semibold hover:underline">
                        Back to Sign In
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f5f5f5] font-['Inter',sans-serif]">
            {/* Top Nav */}
            <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                <Link to="/">
                    <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                        <circle cx="20" cy="20" r="20" fill="#0052FF" />
                        <path
                            d="M20 8C13.373 8 8 13.373 8 20C8 26.627 13.373 32 20 32C25.822 32 30.704 27.969 31.747 22.5H25.4C24.478 25.107 22.444 27 20 27C16.686 27 14 23.866 14 20C14 16.134 16.686 13 20 13C22.444 13 24.478 14.893 25.4 17.5H31.747C30.704 12.031 25.822 8 20 8Z"
                            fill="white"
                        />
                    </svg>
                </Link>
                <nav className="flex items-center gap-6">
                    <Link to="/" className="text-gray-600 text-sm font-medium hover:text-gray-900 transition">Home</Link>
                    <Link to="/explore" className="text-gray-600 text-sm font-medium hover:text-gray-900 transition">Explore</Link>
                    <button
                        onClick={handleLogout}
                        className="bg-[#0052FF] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-blue-700 transition"
                    >
                        Sign Out
                    </button>
                </nav>
            </div>

            {/* Main Content */}
            <div className="max-w-3xl mx-auto px-6 py-12">

                {/* Profile Header Card */}
                <div className="bg-white rounded-[24px] p-8 mb-6 shadow-sm">
                    <div className="flex items-center gap-6">
                        {/* Avatar */}
                        <div className="w-20 h-20 rounded-full bg-[#0052FF] flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-2xl font-bold">{getInitials(user?.name)}</span>
                        </div>
                        <div>
                            <h1 className="text-[28px] font-bold text-gray-900 tracking-tight mb-1">
                                {user?.name}
                            </h1>
                            <p className="text-gray-500 text-[15px]">{user?.email}</p>
                        </div>
                    </div>
                </div>

                {/* Account Details Card */}
                <div className="bg-white rounded-[24px] p-8 mb-6 shadow-sm">
                    <h2 className="text-[18px] font-bold text-gray-900 mb-6">Account Details</h2>

                    <div className="flex flex-col gap-5">
                        <div className="flex items-center justify-between py-4 border-b border-gray-100">
                            <div>
                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Full Name</p>
                                <p className="text-gray-900 font-medium text-[15px]">{user?.name}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-4 border-b border-gray-100">
                            <div>
                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Email Address</p>
                                <p className="text-gray-900 font-medium text-[15px]">{user?.email}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-4 border-b border-gray-100">
                            <div>
                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Member Since</p>
                                <p className="text-gray-900 font-medium text-[15px]">{formatDate(user?.createdAt)}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-4">
                            <div>
                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Account ID</p>
                                <p className="text-gray-900 font-medium text-[15px] font-mono">{user?._id}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions Card */}
                <div className="bg-white rounded-[24px] p-8 shadow-sm">
                    <h2 className="text-[18px] font-bold text-gray-900 mb-6">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <Link
                            to="/explore"
                            className="flex items-center gap-3 bg-[#f5f8ff] hover:bg-blue-50 transition rounded-2xl p-4 cursor-pointer"
                        >
                            <div className="w-10 h-10 bg-[#0052FF] rounded-full flex items-center justify-center flex-shrink-0">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" />
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900 text-sm">Explore Assets</p>
                                <p className="text-gray-500 text-xs">Browse crypto markets</p>
                            </div>
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 bg-[#fff5f5] hover:bg-red-50 transition rounded-2xl p-4 cursor-pointer text-left w-full"
                        >
                            <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900 text-sm">Sign Out</p>
                                <p className="text-gray-500 text-xs">Log out of your account</p>
                            </div>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Profile;
