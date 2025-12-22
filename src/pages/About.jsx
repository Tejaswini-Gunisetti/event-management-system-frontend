import React from "react";

const About = () => {
  return (
    <section className="min-h-screen bg-black text-white pt-24 px-6">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* ROW 1 — IMAGE + PARAGRAPH */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}
          <div className="w-full aspect-video overflow-hidden rounded-lg">
            <img
              src="https://aepedu.in/wp-content/uploads/2022/01/Untitled-design-23.jpg"
              alt="Event management"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* TEXT */}
          <div>
            <h1 className="text-4xl font-bold mb-6">
              About <span className="text-gray-400">EventHub</span>
            </h1>

            <p className="text-gray-400 leading-7 mb-4">
              EventHub is a modern event management platform designed to help
              organizers plan, manage, and execute events efficiently while
              providing attendees with a seamless digital experience.
            </p>

            <p className="text-gray-400 leading-7">
              From hackathons and conferences to cultural fests, EventHub ensures
              smooth coordination, real-time insights, and effortless
              engagement.
            </p>
          </div>
        </div>

        {/* ROW 2 — STATS (WHITE BORDER) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div className="border border-white p-6 rounded-md">
            <h2 className="text-3xl font-bold">500+</h2>
            <p className="text-gray-400 text-sm mt-1">Events Managed</p>
          </div>

          <div className="border border-white p-6 rounded-md">
            <h2 className="text-3xl font-bold">10K+</h2>
            <p className="text-gray-400 text-sm mt-1">Users Registered</p>
          </div>

          <div className="border border-white p-6 rounded-md">
            <h2 className="text-3xl font-bold">99%</h2>
            <p className="text-gray-400 text-sm mt-1">Uptime</p>
          </div>

          <div className="border border-white p-6 rounded-md">
            <h2 className="text-3xl font-bold">24/7</h2>
            <p className="text-gray-400 text-sm mt-1">Support</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
