import React from "react";

const FAQSection = () => {
  const faqs = [
    {
      question: "What is the return policy?",
      answer:
        "You can return any item within 30 days of purchase as long as it is in its original condition.",
    },
    {
      question: "How long does shipping take?",
      answer: "Shipping usually takes 3-7 business days, depending on your location.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "You can contact our customer support team through the Contact Us page or email us directly at support@example.com.",
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we offer international shipping to select countries. Fees may apply.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="group border border-gray-300 bg-gray-50 p-4 rounded-md"
          >
            <summary className="flex justify-between items-center font-medium text-lg cursor-pointer">
              <span>{faq.question}</span>
              <span className="group-open:rotate-180 transform transition-transform">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-gray-700">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;
