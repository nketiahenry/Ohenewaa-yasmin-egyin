"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-black text-white flex items-center justify-center px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-pink-500 text-lg mb-3">
            Official Website
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Ohenewaa
            <span className="text-pink-500"> Yasmin</span>
          </h1>

          <p className="mt-6 text-gray-300 text-lg leading-8">
            Welcome to my official website.
            Explore my latest photos, videos, premium content,
            and connect with me on social media.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#gallery"
              className="bg-pink-500 hover:bg-pink-600 px-7 py-3 rounded-full font-semibold transition"
            >
              View Gallery
            </a>

            <a
              href="#videos"
              className="border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-7 py-3 rounded-full font-semibold transition"
            >
              Watch Videos
            </a>

          </div>

          <div className="mt-10 flex gap-6">

            <a
              href="https://www.tiktok.com/@ohenewaa_yasmin_lil_beef?_r=1&_t=ZS-985sygtttVy"
              target="_blank"
              className="text-pink-500 hover:text-white"
            >
              TikTok
            </a>

            <a
              href="https://x.com/ohenewaayasmin?s=11"
              target="_blank"
              className="text-pink-500 hover:text-white"
            >
              X
            </a>

            <a
              href="https://youtube.com/@ohenewaa-g5n?si=2qqH1QOFPxrXWNd-"
              target="_blank"
              className="text-pink-500 hover:text-white"
            >
              YouTube
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <Image
            src="/images/profile.jpg"
            alt="Ohenewaa Yasmin"
            width={450}
            height={550}
            className="rounded-3xl shadow-2xl border-4 border-pink-500 object-cover"
          />

        </div>

      </div>
    </section>
  );
}