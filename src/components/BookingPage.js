import React from "react";
import BookingForm from "./BookingForm";

export default function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <div className="max-w-2xl mx-auto my-10 p-8 bg-[#fffef6] rounded-xl shadow-lg font-[Poppins]">
      <h1 className="text-center text-3xl font-bold text-[#495e57] mb-2">
        Reserve a Table
      </h1>

      <p className="text-center text-gray-600 mb-8">
        Please fill in the details below to make your reservation.
      </p>

      <div className="mb-5">
        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
          submitForm={submitForm}
        />
      </div>

      <p className="mt-6 italic text-center text-sm text-gray-700">
        Note: Reservations are available for up to{" "}
        <span className="font-semibold text-[#495e57]">10 guests</span> only.
      </p>
    </div>
  );
}
