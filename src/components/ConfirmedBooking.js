import React from "react";
import { useLocation } from "react-router-dom";

const ConfirmedBooking = () => {
  const location = useLocation();
  const { formData } = location.state || {}; 

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold text-green-600">Booking Confirmed!</h1>
      <p className="mt-2 text-gray-700">
        Thank you for your reservation. We look forward to seeing you!
      </p>

      {formData && (
        <div className="mt-6 text-left inline-block bg-gray-100 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Your Reservation Details</h2>
          <p><span className="font-medium">First Name:</span> {formData.firstName}</p>
          <p><span className="font-medium">Last Name:</span> {formData.lastName}</p>
          <p><span className="font-medium">Mobile:</span> {formData.mobile}</p>
          <p><span className="font-medium">Date:</span> {formData.date}</p>
          <p><span className="font-medium">Time:</span> {formData.time}</p>
          <p><span className="font-medium">Guests:</span> {formData.guests}</p>
          <p><span className="font-medium">Occasion:</span> {formData.occasion}</p>
        </div>
      )}
    </div>
  );
};

export default ConfirmedBooking;
