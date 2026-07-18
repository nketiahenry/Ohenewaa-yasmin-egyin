export default function Stats() {
  return (
    <section
      id="stats"
      className="bg-black py-20 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-pink-500">
          My Journey
        </h2>

        <p className="text-center text-gray-300 mt-4 text-xl">
          A few highlights of my creator journey.
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-12">

          <div className="bg-slate-900 rounded-3xl border border-pink-500 p-8 text-center">
            <h3 className="text-5xl font-bold text-pink-500">
              100K+
            </h3>
            <p className="mt-4 text-gray-300">
              Followers
            </p>
          </div>

          <div className="bg-slate-900 rounded-3xl border border-pink-500 p-8 text-center">
            <h3 className="text-5xl font-bold text-pink-500">
              10M+
            </h3>
            <p className="mt-4 text-gray-300">
              Total Views
            </p>
          </div>

          <div className="bg-slate-900 rounded-3xl border border-pink-500 p-8 text-center">
            <h3 className="text-5xl font-bold text-pink-500">
              500+
            </h3>
            <p className="mt-4 text-gray-300">
              Videos Posted
            </p>
          </div>

          <div className="bg-slate-900 rounded-3xl border border-pink-500 p-8 text-center">
            <h3 className="text-5xl font-bold text-pink-500">
              24/7
            </h3>
            <p className="mt-4 text-gray-300">
              Active Online
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}