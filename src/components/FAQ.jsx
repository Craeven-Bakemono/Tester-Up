// src/components/FAQ.jsx
export default function FAQ() {
  const faqs = [
    {
      q: "Is it free to join?",
      a: "Yes, creating an account is completely free.",
    },
    {
      q: "How much can I earn?",
      a: "Earnings vary depending on the number of tasks you complete and the time you invest.",
    },
    {
      q: "How do I get paid?",
      a: "Payments are processed via PayPal or bank transfer once you reach the payout threshold.",
    },
    {
      q: "Do I need experience?",
      a: "No, anyone can join — no prior experience is needed.",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-6">
      <h2 className="text-2xl font-bold text-center mb-10">Frequently Asked Questions</h2>
      <div className="max-w-3xl mx-auto space-y-6">
        {faqs.map((f, i) => (
          <div key={i} className="p-4 border rounded-xl shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2">{f.q}</h3>
            <p className="text-gray-700">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
