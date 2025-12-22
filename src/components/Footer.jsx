import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-bold text-white">
            Event<span className="text-gray-400">Hub</span>
          </h3>
          <p className="mt-4 text-sm">
            Your all-in-one event management platform to organize,
            manage, and attend events with ease.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/events" className="hover:text-white">Events</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <p>Email: support@eventhub.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <div className="text-center py-4 text-sm border-t border-[#1F1F1F]">
        © {new Date().getFullYear()} EventHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
