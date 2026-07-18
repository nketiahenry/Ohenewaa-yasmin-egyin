"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[9999]">
      <div className="w-20 h-20 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>

      <h1 className="text-pink-500 text-4xl font-bold mt-8">
        Ohenewaa Yasmin
      </h1>

      <p className="text-gray-300 mt-4">
        Loading...
      </p>
    </div>
  );
}