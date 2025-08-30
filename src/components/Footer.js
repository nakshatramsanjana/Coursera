function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-5 text-center mt-10">
      <h3 className="text-[#F4CE14] mb-2 text-lg font-semibold">
        Little Lemon Restaurant
      </h3>
      <p>123 Main Street, Chicago, IL</p>
      <p>Open Daily: 11:00 AM - 11:00 PM</p>
      <p className="text-sm mt-2 text-gray-400">
        © {new Date().getFullYear()} Little Lemon. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
