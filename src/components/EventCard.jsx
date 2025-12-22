import React from "react";
import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
  const remainingSlots = event.slots - event.filled;
  const percentage = (event.filled / event.slots) * 100;

  return (
    <div
      className="group border border-white rounded-lg overflow-hidden
      transition-all duration-300
      hover:-translate-y-2 hover:text-white"
    >
      {/* IMAGE */}
      <div className="aspect-video overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover
          transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* CONTENT */}
      <div className="p-5 flex flex-col group-hover:text-white">
        <h3 className="text-xl font-semibold mb-2">
          {event.title}
        </h3>

        <p className="text-sm text-gray-400 mb-1">
          📅 {event.date}
        </p>

        <p className="text-sm text-gray-400 mb-3">
          📍 {event.location}
        </p>

        <p className="text-xs group-hover:font-semibold uppercase tracking-wide mb-4 opacity-70">
          {event.category}
        </p>

        {/* SLOTS SECTION */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1">
            <span>Slots Left</span>
            <span className="font-semibold">{remainingSlots}</span>
          </div>

          <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300
                ${
                  remainingSlots <= 5
                    ? "bg-red-500"
                    : remainingSlots <= 20
                    ? "bg-yellow-400"
                    : "bg-white"
                }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* ACTIONS */}
        <div className="mt-auto flex gap-3">
          {/* DETAILS BUTTON */}
          <Link
            to={`/events/${event.id}`}
            className="
              px-4 py-2 rounded-md text-sm transition-all duration-300
              bg-black text-white border border-white
              hover:bg-white hover:text-black hover:border-black
            "
          >
            Details
          </Link>

          {/* REGISTER BUTTON (NAVIGATION) */}
          {remainingSlots <= 0 ? (
            <button
              disabled
              className="px-4 py-2 rounded-md text-sm bg-gray-400 text-gray-700 cursor-not-allowed"
            >
              Full
            </button>
          ) : (
            <Link
              to={`/events/${event.id}/register`}
              className="
                px-4 py-2 rounded-md text-sm transition-all duration-300
                bg-white text-black border border-white
                hover:bg-black hover:text-white hover:border-white
              "
            >
              Register
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
