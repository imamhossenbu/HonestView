import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate("/");
    };

    const getNavLinkClass = ({ isActive }) =>
        isActive ? "px-4 py-2 bg-blue-500 rounded-lg text-white  font-semibold" : "hover:text-gray-300";

    return (
        <nav className="bg-gray-800 px-8 text-white fixed top-0 left-0 w-full z-50 shadow-md">
            <div className="container mx-auto flex items-center justify-between px-4 py-3">
                {/* Logo */}
                <div className="text-xl font-bold">
                    <NavLink to="/">HonestView</NavLink>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-6 justify-center items-center flex-1">
                    <NavLink to="/" className={getNavLinkClass}>
                        Home
                    </NavLink>
                    <NavLink to="/services" className={getNavLinkClass}>
                        Services
                    </NavLink>
                    <NavLink to="/contact" className={getNavLinkClass}>
                        Contact Us
                    </NavLink>
                    {user && (
                        <>
                            <NavLink to="/add-service" className={getNavLinkClass}>
                                Add Service
                            </NavLink>
                            <NavLink to="/my-reviews" className={getNavLinkClass}>
                                My Reviews
                            </NavLink>
                            <NavLink to="/my-services" className={getNavLinkClass}>
                                My Services 
                            </NavLink>
                        </>
                    )}
                </div>

                {/* Auth Buttons */}
                <div className="hidden md:flex space-x-4">
                    {!user ? (
                        <>
                            <button className="btn btn-secondary">
                                <NavLink to="/login">
                                    Login
                                </NavLink>
                            </button>
                            <button className="btn btn-primary">
                                <NavLink to="/register">
                                    Register
                                </NavLink>
                            </button>
                        </>
                    ) : (
                        <div className="flex items-center space-x-2">
                            <img
                                src={
                                    user?.photoURL ||
                                    "https://i.ibb.co.com/RPQ0Rfd/androgynous-avatar-non-binary-queer-person.jpg"
                                }
                                alt="Avatar"
                                className="w-8 h-8 rounded-full border-2 border-gray-600"
                            />
                            <button
                                onClick={onLogout}
                                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-300"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3.75 6.75h16.5m-16.5 5.25h16.5m-16.5 5.25h16.5"
                        />
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-gray-700">
                    <div className="flex flex-col space-y-4 px-4 py-2">
                        <NavLink to="/" className={getNavLinkClass}>
                            Home
                        </NavLink>
                        <NavLink to="/services" className={getNavLinkClass}>
                            Services
                        </NavLink>
                        <NavLink to="/contact" className={getNavLinkClass}>
                           Contact Us 
                        </NavLink>
                        {!user ? (
                            <>
                                <NavLink to="/login" >
                                    Login
                                </NavLink>
                                <NavLink to="/register">
                                    Register
                                </NavLink>
                            </>
                        ) : (
                            <>
                                <NavLink to="/add-service" className={getNavLinkClass}>
                                    Add Service
                                </NavLink>
                                <NavLink to="/my-reviews" className={getNavLinkClass}>
                                    My Reviews
                                </NavLink>
                                <NavLink to="/my-services" className={getNavLinkClass}>
                                    My Services 
                                </NavLink>
                                <div className="flex items-center space-x-2">
                                    <img
                                        src={
                                            user?.photoURL ||
                                            "https://i.ibb.co.com/RPQ0Rfd/androgynous-avatar-non-binary-queer-person.jpg"
                                        }
                                        alt="Avatar"
                                        className="w-8 h-8 rounded-full border-2 border-gray-600"
                                    />
                                    <button
                                        onClick={onLogout}
                                        className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
