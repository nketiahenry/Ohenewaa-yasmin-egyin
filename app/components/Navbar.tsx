import MobileMenu from "./MobileMenu";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-6 py-5 sticky top-0 z-50 shadow-lg border-b border-pink-500">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <h1 className="text-2xl font-bold text-pink-500">
          Ohenewaa Yasmin
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-lg">

          <a href="#home" className="hover:text-pink-500 transition">
            Home
          </a>

          <a href="#about" className="hover:text-pink-500 transition">
            About
          </a>

          <a href="#gallery" className="hover:text-pink-500 transition">
            Gallery
          </a>

          <a href="#videos" className="hover:text-pink-500 transition">
            Videos
          </a>

          <a href="#premium" className="hover:text-pink-500 transition">
            Premium
          </a>

          <a href="#contact" className="hover:text-pink-500 transition">
            Contact
          </a>

        </div>

        {/* Mobile Menu */}
        <MobileMenu />

      </div>
    </nav>
  );
}