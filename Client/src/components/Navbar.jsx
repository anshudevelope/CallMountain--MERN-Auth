import { useContext, useState } from "react";
import { Link, Links, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";

export default function Navbar() {
    axios.defaults.withCredentials = true;

    const navigate = useNavigate();

    const [open, setOpen] = useState(false);
    const { userData, backendUrl, setIsLoggedIn, setUserData } = useContext(AuthContext);
    console.log(userData);


    const navLinks = ["About", "Hikes", "Equipment", "Stories", "Contact"];

    const sendVerifyEmail = async () => {
        // console.log("verify button clicked");
        
        try {
            const { data } = await axios.post(backendUrl + '/api/auth/send-verify-otp');

            if (data.success) {
                navigate('/verify-email');
                toast.success(data.message)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log("error in sending verify email");
            toast.error(error.message)
        }
    }

    const logout = async () => {
        try {
            axios.defaults.withCredentials = true;
            const { data } = await axios.post(backendUrl + '/api/auth/logout');
            data.success && setIsLoggedIn(false);
            data.success && setUserData(null);
            toast.success("logout successfully");
            navigate('/')
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-linear-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
                {/* Logo */}
                <div className="text-2xl font-bold tracking-wide text-white">
                    <Link to="/" style={{ fontFamily: "cursive" }}>
                        <span style={{ fontFamily: "cursive" }} className="text-[#f5c16c] cursor-pointer">Call</span>Mountain
                    </Link>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-10 text-white font-medium">
                    {navLinks.map((link) => (
                        <li key={link}>
                            <Link
                                to={`/${link.toLowerCase()}`}
                                className="relative cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-[2px] after:bg-[#f5c16c] after:transition-all after:duration-300 hover:after:w-full hover:text-[#f5c16c]"
                            >
                                {link}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Login Button */}
                {userData ?

                    <div
                        className="relative group w-10 h-10 rounded-full bg-[#f5c16c] text-[#0f2027] flex items-center justify-center font-bold text-lg cursor-pointer hover:scale-105 transition"
                        title={userData.name}
                    >
                        {userData.name[0].toUpperCase()}

                        {/* Dropdown */}
                        <div
                            className="absolute top-12 right-0 w-40 bg-[#0f2027] text-white rounded-xl shadow-lg border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300"
                        >
                            <ul className="py-2 text-sm">
                                <li>
                                    <Link
                                        to="/dashboard"
                                        className="block px-4 py-2 hover:bg-white/10 transition"
                                    >
                                        Dashboard
                                    </Link>
                                </li>
                                {!userData.isAccountVerified && <li>
                                    <button
                                        onClick={sendVerifyEmail}
                                        className="block px-4 py-2 hover:bg-white/10 transition cursor-pointer"
                                    >
                                        Verify Email
                                    </button>
                                </li>}
                                <li>
                                    <button
                                        onClick={logout}
                                        className="w-full text-left px-4 py-2 hover:bg-red-500/10 text-red-400 transition cursor-pointer"
                                    >
                                        Logout
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>

                    :

                    <div className="hidden md:block">
                        <Link to='/login'><button className="px-6 py-2 cursor-pointer rounded-full bg-[#f5c16c] text-[#0f2027] font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg">
                            Login
                        </button></Link>
                    </div>

                }

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white focus:outline-none cursor-pointer"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle Menu"
                >
                    {open ? (
                        /* Close Icon */
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-7 h-7"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        /* Hamburger Icon */
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-7 h-7"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out bg-[#0f2027] ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <ul className="flex flex-col items-center gap-6 py-6 text-white font-medium">
                    {navLinks.map((link) => (
                        <li key={link}>
                            <Link
                                to={`/${link.toLowerCase()}`}
                                className="hover:text-[#f5c16c] transition duration-300"
                                onClick={() => setOpen(false)}
                            >
                                {link}
                            </Link>
                        </li>
                    ))}
                    <Link
                        to="/login"
                        className="mt-2 px-8 py-2 rounded-full bg-[#f5c16c] text-[#0f2027] font-semibold hover:scale-105 transition duration-300"
                        onClick={() => setOpen(false)}
                    >
                        {userData ? userData.name : "Login"}
                    </Link>
                </ul>
            </div>
        </nav >
    );
}
