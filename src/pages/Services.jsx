import React from "react";

const services = [
  "Event Creation & Management",
  "Online Registration & Ticketing",
  "Event Promotion & Analytics",
  "User & Admin Dashboards",
  "Secure Authentication System",
];

const Services = () => {
  return (
    <section className="min-h-screen bg-black text-white pt-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">
          Our <span className="text-gray-400">Services</span>
        </h1>

        <ul className="space-y-4">
          {services.map((service, index) => (
            <li
              key={index}
              className="border border-[#1F1F1F] p-4 rounded-md text-gray-300 hover:border-white transition"
            >
              {service}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
