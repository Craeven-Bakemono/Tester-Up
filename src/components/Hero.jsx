import heroImage from "../assets/images/relaxed-user.jpg"

// src/components/Hero.jsx
export default function Hero() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-10">
        {/* Left: Text content */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Get Paid to Test Apps & Games
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of users worldwide earning rewards by sharing
            feedback on new apps. It’s free, simple, and flexible.
          </p>
          <a
            href="https://www.testerup.com/earn_money/registration/"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition"
          >
            Sign Up Free
          </a>
        </div>

        {/* Right: Hero image */}
        <div className="flex justify-center md:justify-end">
          <img 
            src={heroImage}
            alt="Person testing an app on a smartphone"
            className="rounded-2xl shadow-lg  object-cover l-25 w-80"
          />
        </div>
      </div>
    </section>
  );
}

