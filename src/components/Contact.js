import React, { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-xl mx-auto p-10 bg-yellow-50 rounded-xl shadow-md">
      <h1 className="text-2xl font-bold text-center text-[#495E57]">
        Contact Us
      </h1>
      <form onSubmit={handleSubmit} className="grid gap-4 mt-6">
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
        />
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your Email"
          required
          className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
        />
        <textarea
          id="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your Message"
          required
          rows="5"
          className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
        />
        <button
          type="submit"
          className="p-3 rounded-lg bg-yellow-400 text-[#333] font-bold hover:bg-yellow-300 transition cursor-pointer"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
