import React from "react";
import { useParams, Link } from "react-router-dom";

const events = [
  {
    id: "1",
    title: "Hackathon 2025",
    category: "Technology",
    date: "March 25, 2025",
    location: "Hyderabad",
    slots: 100,
    filled: 85,
  },
  {
    id: "2",
    title: "Tech Conference",
    category: "Conference",
    date: "April 10, 2025",
    location: "Bangalore",
    slots: 200,
    filled: 195,
  },
  {
    id: "3",
    title: "Startup Meetup",
    category: "Networking",
    date: "May 5, 2025",
    location: "Mumbai",
    slots: 80,
    filled: 60,
  },
];

const EventRegister = () => {
  const { id } = useParams();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 text-center">
        Event not found
      </div>
    );
  }

  const remaining = event.slots - event.filled;
  const percentage = (event.filled / event.slots) * 100;

  return (
    <section className="min-h-screen bg-black text-white pt-24 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT — EVENT SUMMARY */}
        <div className="border border-white rounded-lg p-6">
          <h2 className="text-3xl font-bold mb-4">
            {event.title}
          </h2>
          <h3 className="text-gray-400 font-semibold uppercase mb-4">{event.category}</h3>
          <p className="text-gray-400 mb-1">📅 {event.date}</p>
          <p className="text-gray-400 mb-6">📍 {event.location}</p>

          {/* SLOTS */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Slots Left</span>
              <span className="font-semibold">{remaining}</span>
            </div>

            <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300
                  ${
                    remaining <= 5
                      ? "bg-red-500"
                      : remaining <= 20
                      ? "bg-yellow-400"
                      : "bg-white"
                  }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <Link
            to={`/events/${event.id}`}
            className="text-sm text-blue-400 hover:underline font-semibold"
          >
            ← Back to Event Details
          </Link>
        </div>

        {/* RIGHT — REGISTRATION FORM */}
        <div className="border border-white rounded-lg p-6">
          <h3 className="text-2xl font-semibold mb-6">
            Register for Event
          </h3>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full bg-transparent border border-white px-4 py-3 rounded-md focus:outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full bg-transparent border border-white px-4 py-3 rounded-md focus:outline-none"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
              className="w-full bg-transparent border border-white px-4 py-3 rounded-md focus:outline-none"
            />

            <button
              type="submit"
              disabled={remaining <= 0}
              className={`
                w-full py-3 rounded-md font-semibold transition
                ${
                  remaining <= 0
                    ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                    : "bg-white text-black hover:bg-black hover:text-white border border-white"
                }
              `}
            >
              {remaining <= 0 ? "Event Full" : "Confirm Registration"}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default EventRegister;
