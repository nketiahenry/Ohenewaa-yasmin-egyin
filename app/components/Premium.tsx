export default function Premium() {
  return (
    <section
      id="premium"
      className="py-20 bg-gradient-to-b from-black via-pink-950 to-black text-white"
    >
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-pink-500">
          Premium VIP Access
        </h2>

        <p className="text-center text-gray-300 mt-6 text-xl">
          Unlock exclusive content and become one of my VIP supporters.
        </p>

        <div className="mt-14 grid md:grid-cols-2 gap-10">

          {/* Benefits Card */}
          <div className="bg-slate-900 border border-pink-500 rounded-3xl p-8 shadow-2xl">

            <h3 className="text-3xl font-bold text-pink-400 mb-8">
              What You Get
            </h3>

            <div className="space-y-5 text-lg">

              <p>✔ Exclusive Photos</p>

              <p>✔ Premium Videos</p>

              <p>✔ Behind The Scenes Content</p>

              <p>✔ Daily Updates</p>

              <p>✔ Private VIP Access</p>

              <p>✔ Early Content Releases</p>

              <p>✔ Direct Support</p>

            </div>

          </div>

          {/* Membership Card */}
          <div className="bg-slate-900 border border-pink-500 rounded-3xl p-8 shadow-2xl">

            <h3 className="text-3xl font-bold text-pink-400">
              VIP Membership
            </h3>

            <h1 className="text-6xl font-bold text-white mt-6">
              GHS 100
            </h1>

            <p className="text-gray-400 mt-2">
              One Month Access
            </p>

            <hr className="my-8 border-pink-500" />

            <h3 className="text-2xl font-bold text-pink-400">
              Payment Methods
            </h3>

            <div className="mt-6 space-y-3 text-lg">

              <p>📱 MTN Mobile Money</p>

              <p><strong>0556220921</strong></p>

              <p>💳 Visa</p>

              <p>💳 Mastercard</p>

              <p>🍎 Apple Pay</p>

            </div>

            <a
              href="#contact"
              className="block mt-10 bg-pink-500 hover:bg-pink-600 rounded-full py-4 text-center text-xl font-bold transition"
            >
              Subscribe Now
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}