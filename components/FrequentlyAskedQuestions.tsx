const questions = [
  {
    question: "Where is Devagowri Ocean View located?",
    answer:
      "Devagowri Ocean View is in Manthara, Varkala, Edava, Kerala 695311. It is a private service villa and homestay close to Varkala and nearby coastal attractions.",
  },
  {
    question: "Is Devagowri Ocean View a homestay near Varkala Beach?",
    answer:
      "Yes. Devagowri Ocean View is a homestay-style service villa in Varkala that guests can use as a comfortable base for beach visits, local cafés and attractions around the coast.",
  },
  {
    question: "What facilities are available at the villa?",
    answer:
      "The property has comfortable rooms, a swimming pool and a garden. Guests can enquire about the exact room facilities and current availability before booking.",
  },
  {
    question: "Is Devagowri Ocean View suitable for families?",
    answer:
      "The villa offers a calm, private setting and several room options, making it suitable for couples and families. Contact the property to confirm occupancy, room setup and availability for your group.",
  },
  {
    question: "How can I check availability or enquire about a stay?",
    answer:
      "Use the booking page to send an enquiry with your check-in date, check-out date and number of guests. You can also call or WhatsApp the property using the contact numbers listed on the website.",
  },
];

export default function FrequentlyAskedQuestions() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <span className="text-xs font-semibold tracking-[0.16em] text-primary">PLAN YOUR STAY</span>
      <h2 id="faq-heading" className="mt-3 max-w-xl font-serif text-4xl tracking-[-0.04em] sm:text-5xl">
        Frequently asked <em className="font-normal text-[#a98558]">questions.</em>
      </h2>
      <div className="mt-8 grid gap-px border border-border bg-border md:grid-cols-2">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group bg-background p-5 sm:p-6">
            <summary className="cursor-pointer list-none pr-8 text-base font-semibold text-foreground">
              {question}
            </summary>
            <p className="mt-3 text-sm leading-7 text-text-secondary">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
