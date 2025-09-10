// src/components/Benefits.jsx
export default function Benefits() {
  const benefits = [
    "Earn extra income in your spare time",
    "Work whenever and wherever you want",
    "No special skills required",
    "Secure payments to your account",
  ];

  return (
    <section className="bg-gray-50 py-16 px-6 text-center">
      <h2 className="text-2xl font-bold mb-10">Why Join Testerup?</h2>
      <ul className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {benefits.map((b, i) => (
          <li
            key={i}
            className="p-4 border rounded-xl shadow-sm text-gray-700"
          >
            {b}
          </li>
        ))}
      </ul>
    </section>
  );
}
