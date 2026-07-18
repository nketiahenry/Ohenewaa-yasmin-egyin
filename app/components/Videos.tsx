export default function Videos() {
  return (
    <section
      id="videos"
      data-aos="fade-left"
      className="bg-black text-white py-20 px-6"
    >
      <h2 className="text-6xl font-bold text-center text-pink-500">
        My Latest Videos
      </h2>

      <p className="text-center text-gray-300 mt-4 mb-12 text-xl">
        Watch some of my latest content.
      </p>

      <div className="grid md:grid-cols-3 gap-10">

        <div className="bg-slate-900 border border-pink-500 rounded-3xl p-5">
          <video
            controls
            className="w-full rounded-2xl"
            preload="metadata"
          >
            <source src="/videos/profile12.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <h3 className="text-3xl font-bold mt-5">
            Latest Reel
          </h3>
        </div>

        <div className="bg-slate-900 border border-pink-500 rounded-3xl p-5">
          <video
            controls
            className="w-full rounded-2xl"
            preload="metadata"
          >
            <source src="/videos/profile13.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <h3 className="text-3xl font-bold mt-5">
            Behind The Scenes
          </h3>
        </div>

        <div className="bg-slate-900 border border-pink-500 rounded-3xl p-5">
          <video
            controls
            className="w-full rounded-2xl"
            preload="metadata"
          >
            <source src="/videos/profile15.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <h3 className="text-3xl font-bold mt-5">
            Exclusive Clip
          </h3>
        </div>

      </div>
    </section>
  );
}