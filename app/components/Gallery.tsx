import GalleryClient from "./GalleryClient";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-black py-20 px-6 text-white"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-pink-500">
          My Gallery
        </h2>

        <p className="text-center text-gray-300 mt-5 text-xl">
          Explore some of my favorite photos.
        </p>

        <GalleryClient />

      </div>
    </section>
  );
}