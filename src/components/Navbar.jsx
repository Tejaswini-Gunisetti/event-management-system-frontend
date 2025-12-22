import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaInfoCircle,
  FaCalendarAlt,
  FaCogs,
  FaEnvelope,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const NavLinks = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "About", path: "/about", icon: <FaInfoCircle /> },
    { name: "Events", path: "/events", icon: <FaCalendarAlt /> },
    { name: "Services", path: "/services", icon: <FaCogs /> },
    { name: "Contact", path: "/contact", icon: <FaEnvelope /> },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black border-b border-[#1F1F1F]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* LOGO */}
          <Link to="/" className="text-2xl font-bold tracking-wide text-white">
            Event<span className="text-[#B3B3B3]">Hub</span>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex items-center gap-8">
              {NavLinks.map((link, index) => (
                <li key={index}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `relative font-medium transition 
                      ${
                        isActive
                          ? "text-white"
                          : "text-[#B3B3B3] hover:text-white"
                      }`
                    }
                  >
                    {link.name}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all duration-300 hover:w-full" />
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* AUTH BUTTONS */}
            <div className="flex items-center gap-4">
              <Link
                to="/signin"
                className="text-[#B3B3B3] hover:text-white transition flex items-center gap-2"
              >
                <FaSignInAlt />
                Sign In
              </Link>

              <Link
                to="/signup"
                className="border border-white px-4 py-1.5 rounded-md text-white hover:bg-white hover:text-black transition flex items-center gap-2"
              >
                <FaUserPlus />
                Sign Up
              </Link>
            </div>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            className="md:hidden text-2xl text-white"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
          </button>
        </div>
      </nav>

      {/* BACKDROP */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* MOBILE DRAWER */}
      <aside
        className={`fixed top-0 right-0 h-full w-72 bg-black z-50 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-[#1F1F1F]">
          <h2 className="text-xl font-semibold text-white">Menu</h2>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-2xl text-white"
          >
            <FaTimes />
          </button>
        </div>

        {/* LINKS */}
        <ul className="p-6 space-y-6">
          {NavLinks.map((link, index) => (
            <li key={index}>
              <NavLink
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 text-lg transition 
                  ${
                    isActive
                      ? "text-white"
                      : "text-[#B3B3B3] hover:text-white"
                  }`
                }
              >
                <span className="text-white">{link.icon}</span>
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* AUTH (MOBILE) */}
        <div className="px-6 mt-10 space-y-4">
          <Link
            to="/signin"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 border border-[#1F1F1F] text-white py-2 rounded-md hover:bg-white hover:text-black transition"
          >
            <FaSignInAlt />
            Sign In
          </Link>

          <Link
            to="/signup"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 bg-white text-black py-2 rounded-md hover:opacity-90 transition"
          >
            <FaUserPlus />
            Sign Up
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
