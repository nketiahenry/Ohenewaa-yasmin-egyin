"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";

const images = [
  "/images/profile.jpeg",
  "/images/photo1.jpeg",
  "/images/photo2.jpeg",
  "/images/photo3.jpeg",
  "/images/photo4.jpeg",
  "/images/photo5.jpeg",
  "/images/photo6.jpeg",
];

export default function GalleryClient() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-10">
        {images.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl cursor-pointer shadow-xl hover:scale-105 transition duration-300"
            onClick={() => setSelectedImage(image)}
          >
            <Image
              src={image}
              alt={`Gallery ${index + 1}`}
              width={500}
              height={500}
              className="w-full h-72 object-cover"
            />
          </div>
        ))}
      </div>

      {selectedImage && (
        <Lightbox
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </>
  );
}