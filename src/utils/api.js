// src/utils/api.js

// Mock API for available booking times
export const fetchAPI = (date) => {
  const times = [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
  ];

  return times;
};

export const submitAPI = (formData) => {
  console.log("Booking Submitted:", formData);

  return true;
};
