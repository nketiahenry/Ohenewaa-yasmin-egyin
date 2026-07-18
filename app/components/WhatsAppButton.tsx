"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/233506807069"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-3xl transition-all duration-300 z-50"
      aria-label="Chat on WhatsApp"
    >
      💬
    </a>
  );
}