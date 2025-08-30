import React from "react";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto p-10 text-center bg-yellow-50 rounded-xl shadow-md">
      <h1 className="text-3xl font-bold text-[#495E57] mb-6">
        About Little Lemon
      </h1>
      <p className="text-lg leading-relaxed text-gray-800 mb-4">
        Little Lemon is a family-owned Mediterranean restaurant committed to
        serving fresh, delicious meals with a warm and friendly atmosphere. Our
        chefs use the finest ingredients to craft authentic dishes that delight
        every guest.
      </p>
      <p className="text-lg leading-relaxed text-gray-800">
        Our mission is to create a memorable dining experience while sharing the
        flavors of the Mediterranean with our community.
      </p>
    </div>
  );
}
