export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-Blue py-20 px-6 text-center text-white"
    >
      <h2 className="text-5xl font-bold text-pink-500">
        Contact Me
      </h2>

      <p className="mt-6 text-xl text-gray-300">
        I'd love to hear from you!
      </p>

      <div className="mt-10 max-w-2xl mx-auto bg-slate-900 border border-pink-500 rounded-3xl p-10 shadow-2xl">

        <div className="mb-10">
          <p className="text-2xl font-bold text-white">
            📞 Phone
          </p>
          <p className="text-xl text-gray-300 mt-2">
            0506807069
          </p>
        </div>

        <div className="mb-10">
          <p className="text-2xl font-bold text-white">
            📧 Email
          </p>
          <p className="text-xl text-gray-300 mt-2">
            nketiahenry56@email.com
          </p>
        </div>

        <div>
          <p className="text-2xl font-bold text-white">
            📍 Location
          </p>
          <p className="text-xl text-gray-300 mt-2">
            Ghana
          </p>
        </div>

      </div>
    </section>
  );
}