"use client";

import { useState } from "react";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="text-white text-3xl"
      >
        ☰
      </button>

      {open && (
        <div className="absolute top-16 right-6 bg-slate-900 border border-pink-500 rounded-xl p-5 w-56 shadow-2xl z-50">

          <a href="#home" className="block py-2 text-white hover:text-pink-500">
            Home
          </a>

          <a href="#about" className="block py-2 text-white hover:text-pink-500">
            About
          </a>

          <a href="#gallery" className="block py-2 text-white hover:text-pink-500">
            Gallery
          </a>

          <a href="#videos" className="block py-2 text-white hover:text-pink-500">
            Videos
          </a>

          <a href="#premium" className="block py-2 text-white hover:text-pink-500">
            Premium
          </a>

          <a href="#contact" className="block py-2 text-white hover:text-pink-500">
            Contact
          </a>

        </div>
      )}
    </div>
  );
}