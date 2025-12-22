// featured events  to be implemented
import React from "react";

const events = [
  {
    title: "Tech Innovation Summit",
    date: "March 25, 2025",
    location: "Hyderabad",
  },
  {
    title: "Startup Pitch Fest",
    date: "April 2, 2025",
    location: "Bangalore",
  },
  {
    title: "Music & Culture Night",
    date: "April 10, 2025",
    location: "Mumbai",
  },
];

const FeaturedEvents = () => {
  return (
    <section className="bg-[#0A0A0A] text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Featured <span className="text-gray-400">Events</span>
        </h2>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <div
              key={index}
              className="border border-[#1F1F1F] rounded-lg p-6 hover:border-white transition"
            >
              <h3 className="text-xl font-semibold mb-2">
                {event.title}
              </h3>

              <p className="text-gray-400">{event.date}</p>
              <p className="text-gray-400">{event.location}</p>

              <button className="mt-6 w-full border border-white py-2 rounded-md hover:bg-white hover:text-black transition">
                View Details
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedEvents;
