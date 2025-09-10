export default function HowItWorks() {
  const steps = [
    { step: "1", text: "Create your free account" },
    { step: "2", text: "Test apps and games" },
    { step: "3", text: "Get paid for your feedback" },
  ];

  return (
    <section className="py-16 bg-white text-center px-6">
      <h2 className="text-2xl font-bold mb-10">How It Works</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((s) => (
          <div key={s.step} className="p-6 border rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-blue-600 mb-4">{s.step}</div>
            <p className="text-gray-700">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}