export default function Social() {
  return (
    <section
      id="social"
      className="bg-slate-950 py-20 px-6 text-center text-white"
    >
      <h2 className="text-5xl font-bold text-pink-500">
        Follow Me
      </h2>

      <p className="mt-5 text-xl text-gray-300">
        Stay connected with me on all my social media platforms.
      </p>

      <div className="mt-12 flex flex-wrap justify-center gap-6">

        <a
          href="https://www.tiktok.com/@ohenewaa_yasmin_lil_beef?_r=1&_t=ZS-985sygtttVy"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-pink-500 hover:bg-pink-600 px-8 py-4 rounded-full text-xl font-bold transition"
        >
          🎵 TikTok
        </a>

        <a
          href="https://youtube.com/@ohenewaa-g5n?si=2qqH1QOFPxrXWNd-"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-full text-xl font-bold transition"
        >
          ▶️ YouTube
        </a>

        <a
          href="https://x.com/ohenewaayasmin?s=11"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-800 hover:bg-gray-700 px-8 py-4 rounded-full text-xl font-bold transition"
        >
          𝕏 X (Twitter)
        </a>

      </div>
    </section>
  );
}