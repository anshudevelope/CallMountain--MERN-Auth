import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const UserDashboard = () => {
    const [darkMode, setDarkMode] = useState(true);
    const { userData, loading } = useContext(AuthContext);
    console.log(userData);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white">
                Loading Dashboard...
            </div>
        );
    }

    return (
        <div
            className={`min-h-screen px-4 py-10 transition-colors duration-500 ${darkMode ? "bg-linear-to-br from-[#0b1d26] to-[#102a36] text-white" : "bg-gray-100 text-gray-900"}`}
        >
            <Navbar />
            <div className="max-w-6xl my-28 mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${darkMode ? "bg-white/10 text-white hover:bg-white/20" : "bg-gray-900 text-white hover:bg-gray-800"}`}
                    >
                        {darkMode ? "🌙 Dark" : "☀️ Light"}
                    </button>
                    <div>
                        <h1 className="text-3xl md:text-4xl text-center font-semibold">
                            Welcome, <span className="text-[#fbd784]">{userData?.name || "Hiker"}</span>
                        </h1>
                        <p className="text-gray-300 text-center mt-2 text-sm">
                            Here’s your personal hiking dashboard
                        </p>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl shadow-lg">
                        <p className="text-xs text-gray-400">Account Status</p>
                        <p className="text-[#fbd784] font-medium">
                            {userData?.isAccountVerified ? "Active" : "Inactive"}
                        </p>

                    </div>
                </div>

                {/* Dashboard Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Profile Card */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition">
                        <h3 className="text-lg font-medium mb-2">Profile</h3>
                        <p className="text-sm text-gray-300 mb-4">
                            Manage your personal information
                        </p>
                        <div className="space-y-2 text-sm">
                            <p><span className="text-gray-400">Name:</span> {userData?.name || "Hiker"}</p>
                            <p><span className="text-gray-400">Email:</span> {userData?.email || "Not available"}</p>
                        </div>
                    </div>

                    {/* Activity Card */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition">
                        <h3 className="text-lg font-medium mb-2">Your Activity</h3>
                        <p className="text-sm text-gray-300 mb-4">
                            Track your hiking progress
                        </p>
                        <ul className="text-sm text-gray-300 space-y-2">
                            <li>• Total Hikes: 12</li>
                            <li>• Distance Covered: 87 km</li>
                            <li>• Level: Intermediate</li>
                        </ul>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition">
                        <h3 className="text-lg font-medium mb-2">Quick Actions</h3>
                        <p className="text-sm text-gray-300 mb-4">
                            Get started faster
                        </p>
                        <div className="flex flex-col gap-3">
                            <button className="w-full py-2 rounded-lg bg-[#fbd784] text-[#0b1d26] font-medium hover:opacity-90">
                                View Profile
                            </button>
                            <button className="w-full py-2 rounded-lg border border-[#fbd784] text-[#fbd784] hover:bg-[#fbd784]/10">
                                Explore Hikes
                            </button>
                        </div>
                    </div>
                </div>

            </div>
            <Footer />
        </div>
    );
};

export default UserDashboard;
