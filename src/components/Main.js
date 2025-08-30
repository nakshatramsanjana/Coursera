import React from "react";
import { useNavigate } from "react-router-dom";

export default function Main() {
  const navigate = useNavigate();

  return (
    <div className="p-10 text-center bg-[#fefae0] min-h-screen">
      <h1 className="text-4xl font-bold text-[#495e57]">
        Welcome to Little Lemon
      </h1>
      <p className="text-lg mb-10">
        Experience authentic Mediterranean flavors 🍋
      </p>

      <div className="flex justify-center gap-5">
        <button
          onClick={() => navigate("/booking")}
          className="px-6 py-3 text-lg bg-[#495e57] text-white rounded-lg hover:opacity-90 transition"
        >
          Book Your Table
        </button>

        <button
          onClick={() => navigate("/menu")}
          className="px-6 py-3 text-lg bg-[#f4a261] text-white rounded-lg hover:opacity-90 transition"
        >
          View Menu
        </button>
      </div>
    </div>
  );
}
