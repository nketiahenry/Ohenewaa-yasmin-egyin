export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-slate-950 py-20 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-pink-500">
          What People Say
        </h2>

        <p className="text-center text-gray-300 mt-4 text-xl">
          Messages from my amazing supporters.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          <div className="bg-slate-900 border border-pink-500 rounded-3xl p-8">
            <p className="text-gray-300">
              "Amazing content! I always look forward to your new posts."
            </p>

            <h3 className="mt-6 font-bold text-pink-500">
              ⭐⭐⭐⭐⭐
            </h3>

            <p className="text-white mt-2">
              — Loyal Supporter
            </p>
          </div>

          <div className="bg-slate-900 border border-pink-500 rounded-3xl p-8">
            <p className="text-gray-300">
              "One of my favorite creators. Keep doing what you do!"
            </p>

            <h3 className="mt-6 font-bold text-pink-500">
              ⭐⭐⭐⭐⭐
            </h3>

            <p className="text-white mt-2">
              — Happy Fan
            </p>
          </div>

          <div className="bg-slate-900 border border-pink-500 rounded-3xl p-8">
            <p className="text-gray-300">
              "Your premium content is worth every cedi."
            </p>

            <h3 className="mt-6 font-bold text-pink-500">
              ⭐⭐⭐⭐⭐
            </h3>

            <p className="text-white mt-2">
              — VIP Member
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}