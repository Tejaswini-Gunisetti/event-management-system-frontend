import React from "react";

const Contact = () => {
  return (
    <section className="min-h-screen bg-black text-white pt-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">
          Get in <span className="text-gray-400">Touch</span>
        </h1>

        <p className="text-gray-400 mb-10">
          Have questions or want to collaborate? Reach out to us.
        </p>

        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-transparent border border-[#1F1F1F] px-4 py-3 rounded-md text-white focus:outline-none focus:border-white"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-transparent border border-[#1F1F1F] px-4 py-3 rounded-md text-white focus:outline-none focus:border-white"
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full bg-transparent border border-[#1F1F1F] px-4 py-3 rounded-md text-white focus:outline-none focus:border-white"
          />

          <button
            type="submit"
            className="bg-white text-black px-6 py-3 rounded-md font-semibold hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
