import { Plus } from "lucide-react";
import JsonLd from "@/components/JsonLd";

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
    <section className="band" aria-labelledby="faq-heading">
      <JsonLd data={faqSchema} />
      <div className="wrap grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <h2 id="faq-heading">Before you book</h2>
        <div className="border-t border-line">
          {questions.map(({ question, answer }) => (
            <details key={question} className="question border-b border-line">
              <summary>
                {question}
                <Plus size={20} strokeWidth={1.75} aria-hidden="true" />
              </summary>
              <p className="max-w-[62ch] pb-6 text-soft">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
