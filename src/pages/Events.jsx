import React, { useState } from "react";
import EventCard from "../components/EventCard";

const eventsData = [
  {
    id: 1,
    title: "Hackathon 2025",
    date: "March 25, 2025",
    location: "Hyderabad",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600",
    slots: 120,
    filled: 78,
  },
  {
    id: 2,
    title: "Tech Conference",
    date: "April 10, 2025",
    location: "Bangalore",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?w=1600",
    slots: 200,
    filled: 195,
  },
  {
    id: 3,
    title: "Startup Meetup",
    date: "May 5, 2025",
    location: "Mumbai",
    category: "Networking",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600",
    slots: 80,
    filled: 60,
  },
];

const categories = ["All", "Technology", "Conference", "Networking"];

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? eventsData
      : eventsData.filter(
          (event) => event.category === selectedCategory
        );

  return (
    <section className="min-h-screen bg-black text-white pt-24 px-6 pb-12">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl font-bold mb-8">
          Upcoming <span className="text-gray-400">Events</span>
        </h1>

        {/* CATEGORY FILTER */}
        <div className="flex flex-wrap gap-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-md border text-sm transition
                ${
                  selectedCategory === cat
                    ? "bg-white text-black border-white"
                    : "border-white text-white hover:bg-white hover:text-black"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* EVENTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Events;
