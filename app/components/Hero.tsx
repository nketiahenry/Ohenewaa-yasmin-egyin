import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      data-aos="fade-up"
      className="bg-black text-white text-center py-20 px-6"
    >
      <Image
        src="/images/profile.jpg"
        alt="Ohenewaa Yasmin"
        width={350}
        height={350}
        className="rounded-full border-4 border-pink-500 mx-auto shadow-2xl"
      />

      <h1 className="text-6xl md:text-7xl font-extrabold mt-8 text-pink-500">
        Ohenewaa Yasmin
      </h1>

      <p className="text-2xl mt-4 text-gray-300">
        Official Website
      </p>

      <p className="text-xl mt-4 text-gray-400 max-w-3xl mx-auto">
        Welcome to my official website. Explore my latest photos,
        videos, premium content, and connect with me on my social
        media platforms.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">

        <a
          href="#gallery"
          className="bg-pink-500 hover:bg-pink-600 px-8 py-3 rounded-full text-white font-bold transition"
        >
          View Gallery
        </a>

        <a
          href="#premium"
          className="border border-pink-500 hover:bg-pink-500 px-8 py-3 rounded-full text-white font-bold transition"
        >
          Premium Content
        </a>

      </div>
    </section>
  );
}