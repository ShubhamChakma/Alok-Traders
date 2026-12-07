export default function FAQ() {
  const questions = [
    [
      "How can I request a price?",
      "Add products to the enquiry basket and prepare a quotation request.",
    ],

    [
      "Can I enquire about bulk quantities?",
      "Yes, enter the quantities you require in the enquiry form.",
    ],

    [
      "Can I order and pay online?",
      "This website is currently an enquiry catalogue, not an online checkout.",
    ],

    [
      "How can I confirm warranty and availability?",
      "Contact the supplier for current details.",
    ],
  ];

  return (
    <section className="container section narrow">
      <h1>Frequently Asked Questions</h1>

      {questions.map(([question, answer]) => (
        <details
          className="card card-body"
          key={question}
        >
          <summary>{question}</summary>

          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}