import React from "react";

export default function MenuPage() {
  const menuItems = [
    { name: "Greek Salad", price: "$12.99", description: "Crispy lettuce, peppers, olives, and feta cheese." },
    { name: "Bruschetta", price: "$5.99", description: "Grilled bread with garlic, tomatoes, and basil." },
    { name: "Grilled Fish", price: "$20.00", description: "Fresh fish served with seasonal vegetables." },
    { name: "Pasta Alfredo", price: "$15.00", description: "Creamy pasta with parmesan and butter sauce." },
    { name: "Lemon Dessert", price: "$6.99", description: "Refreshing lemon tart with whipped cream." },
  ];

  return (
    <div className="max-w-lg mx-auto text-center">
      <h1 className="text-3xl font-bold mb-6">Our Menu</h1>
      <ul className="space-y-4">
        {menuItems.map((item, index) => (
          <li
            key={index}
            className="p-4 border border-gray-300 rounded-lg bg-gray-100 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold">
              {item.name} <span className="text-green-600">- {item.price}</span>
            </h2>
            <p className="text-gray-700 mt-2">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
