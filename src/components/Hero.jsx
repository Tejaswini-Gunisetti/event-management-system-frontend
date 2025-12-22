import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="bg-black text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Manage & Discover <br />
          <span className="text-gray-400">Events Seamlessly</span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          EventHub helps you create, manage, and attend events effortlessly.
          From tech conferences to cultural fests — everything in one place.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/events"
            className="bg-white text-black px-6 py-3 rounded-md font-semibold hover:opacity-90 transition"
          >
            Explore Events
          </Link>

          <Link
            to="/signin"
            className="border border-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-black transition"
          >
            Create Event
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
