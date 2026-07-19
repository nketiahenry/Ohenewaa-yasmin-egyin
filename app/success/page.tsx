import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-2xl w-full bg-gray-900 border border-pink-500 rounded-3xl p-10 text-center shadow-2xl">

        <div className="text-7xl mb-6">
          🎉
        </div>

        <h1 className="text-5xl font-bold text-pink-500 mb-6">
          Payment Successful!
        </h1>

        <p className="text-white text-xl mb-4">
          Thank you for purchasing Premium Membership.
        </p>

        <p className="text-gray-400 mb-8">
          Your payment has been received successfully.
          Thank you for supporting Ohenewaa Yasmin.
        </p>

        <div className="space-y-4">

          <Link
            href="/"
            className="block bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-full text-xl font-bold transition"
          >
            🏠 Back to Home
          </Link>

          <a
            href="https://wa.me/233556220921"
            target="_blank"
            rel="noopener noreferrer"
            className="block border border-green-500 text-green-400 hover:bg-green-500 hover:text-white py-4 rounded-full text-xl font-bold transition"
          >
            💬 Contact on WhatsApp
          </a>

        </div>

      </div>
    </main>
  );
}