"use client";

import Image from "next/image";

type LightboxProps = {
  image: string;
  onClose: () => void;
};

export default function Lightbox({
  image,
  onClose,
}: LightboxProps) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
    >
      <div
        className="relative max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white text-4xl font-bold"
        >
          ×
        </button>

        <Image
          src={image}
          alt="Gallery Image"
          width={1200}
          height={800}
          className="rounded-2xl w-full h-auto"
        />
      </div>
    </div>
  );
}