import React from "react";
import { useParams, Link } from "react-router-dom";

const events = [
  {
    id: "1",
    title: "Hackathon 2025",
    date: "March 25, 2025",
    location: "Hyderabad",
    category: "Technology",
    slots: 100,
    filled: 85,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600",
    description:
      "A 24-hour coding competition where developers collaborate, innovate, and build real-world solutions using modern technologies.",
  },
  {
    id: "2",
    title: "Tech Conference",
    date: "April 10, 2025",
    location: "Bangalore",
    category: "Conference",
    slots: 200,
    filled: 195,
    image:
      "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?w=1600",
    description:
      "A large-scale technology conference featuring industry leaders, keynote sessions, and discussions about the future of technology.",
  },
  {
    id: "3",
    title: "Startup Meetup",
    date: "May 5, 2025",
    location: "Mumbai",
    category: "Networking",
    slots: 80,
    filled: 60,
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600",
    description:
      "A networking meetup designed for startup founders, investors, and aspiring entrepreneurs to connect and exchange ideas.",
  },
];

const EventDetails = () => {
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
    <section className="min-h-screen bg-black text-white pt-24 px-6 pb-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT — IMAGE */}
        <div className="aspect-video overflow-hidden rounded-lg">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT — DETAILS */}
        <div>
          <span className="text-xs uppercase tracking-wide text-gray-400">
            {event.category}
          </span>

          <h1 className="text-4xl font-bold mt-2 mb-4">
            {event.title}
          </h1>

          <p className="text-gray-400 mb-1">📅 {event.date}</p>
          <p className="text-gray-400 mb-4">📍 {event.location}</p>

          <p className="text-gray-300 leading-7 mb-6">
            {event.description}
          </p>

          {/* SLOTS */}
          <div className="mb-8">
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

          {/* ACTION BUTTONS */}
          <div className="flex gap-4">
            <Link
              to={`/events/${event.id}/register`}
              className={`
                px-6 py-3 rounded-md font-semibold transition
                ${
                  remaining <= 0
                    ? "bg-gray-400 text-gray-700 cursor-not-allowed pointer-events-none"
                    : "bg-white text-black hover:bg-black hover:text-white border border-white"
                }
              `}
            >
              {remaining <= 0 ? "Event Full" : "Register Now"}
            </Link>

            <Link
              to="/events"
              className="border border-white px-6 py-3 rounded-md
              hover:bg-white hover:text-black transition"
            >
              Back to Events
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default EventDetails;
