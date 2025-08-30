import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday",
  });

  const [isValid, setIsValid] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    if (id === "date") {
      dispatch({ type: "UPDATE_TIMES", payload: value });
    }

    validateForm({ ...formData, [id]: value });
  };

  const validateForm = (data) => {
    const valid =
      data.firstName.trim() &&
      data.lastName.trim() &&
      data.mobile.trim().length === 10 &&
      data.date &&
      data.time &&
      data.guests >= 1 &&
      data.guests <= 10 &&
      data.occasion;
    setIsValid(valid);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitForm(formData, navigate);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 p-6 bg-white rounded-xl shadow-md"
    >
      <label htmlFor="firstName" className="font-semibold text-[#495e57]">
        First Name
      </label>
      <input
        type="text"
        id="firstName"
        value={formData.firstName}
        onChange={handleChange}
        required
        className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
      />

      <label htmlFor="lastName" className="font-semibold text-[#495e57]">
        Last Name
      </label>
      <input
        type="text"
        id="lastName"
        value={formData.lastName}
        onChange={handleChange}
        required
        className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
      />

      <label htmlFor="mobile" className="font-semibold text-[#495e57]">
        Mobile Number
      </label>
      <input
        type="tel"
        id="mobile"
        value={formData.mobile}
        onChange={handleChange}
        pattern="[0-9]{10}"
        placeholder="10-digit number"
        required
        className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
      />

      <label htmlFor="date" className="font-semibold text-[#495e57]">
        Choose Date
      </label>
      <input
        type="date"
        id="date"
        value={formData.date}
        onChange={handleChange}
        required
        min={new Date().toISOString().split("T")[0]}
        className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
      />

      <label htmlFor="time" className="font-semibold text-[#495e57]">
        Choose Time
      </label>
      <select
        id="time"
        value={formData.time}
        onChange={handleChange}
        required
        className="p-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
      >
        <option value="">Select a time</option>
        {availableTimes.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <label htmlFor="guests" className="font-semibold text-[#495e57]">
        Number of Guests
      </label>
      <input
        type="number"
        id="guests"
        placeholder="1"
        min="1"
        max="10"
        value={formData.guests}
        onChange={handleChange}
        required
        className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
      />

      <label htmlFor="occasion" className="font-semibold text-[#495e57]">
        Occasion
      </label>
      <select
        id="occasion"
        value={formData.occasion}
        onChange={handleChange}
        required
        className="p-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
      >
        <option value="Birthday">Birthday</option>
        <option value="Anniversary">Anniversary</option>
      </select>

      <input
        type="submit"
        value="Make Your Reservation"
        disabled={!isValid}
        className={`p-3 rounded-lg font-semibold text-gray-800 transition 
          ${isValid ? "bg-yellow-400 hover:bg-yellow-500 cursor-pointer" : "bg-gray-300 cursor-not-allowed"}`}
      />
    </form>
  );
}
