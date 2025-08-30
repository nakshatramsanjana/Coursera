function Header() {
  return (
    <header className="bg-[#495E57] text-white py-4 px-5 text-center">
      <h1 className="m-0 text-[#F4CE14] text-2xl font-bold">
        Little Lemon Restaurant
      </h1>
      <nav className="mt-3">
        <a href="/" className="text-white mx-4 no-underline hover:underline">
          Home
        </a>
        <a href="/menu" className="text-white mx-4 no-underline hover:underline">
          Menu
        </a>
        <a href="/about" className="text-white mx-4 no-underline hover:underline">
          About
        </a>
        <a href="/contact" className="text-white mx-4 no-underline hover:underline">
          Contact
        </a>
      </nav>
    </header>
  );
}

export default Header;
