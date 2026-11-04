import React, { useState } from "react";

export const faqCategories = [
  {
    title: "🍹 Our Services",
    items: [
      {
        question: "What is included in the quote?",
        answer: "We provide certified bartenders, all necessary bar tools and equipment, a bar supplies package (mixers, garnishes, disposable cups, straws, napkins, and ice) and optional add-ons like a portable bar rental or hydration station. You supply the alcohol, we handle the rest!"
      },
      {
        question: "What kind of events do you service?",
        answer: "Whether it’s an elegant wedding, a lively birthday bash, a corporate mixer, or cozy backyard get togethers, we tailor our bartending services to fit your vision. From engagement parties to holiday gatherings and everything in between—if there’s a reason to toast, we’re there to shake, stir, and serve."
      },
      {
        question: "What drinks can you serve? Do you offer non-alcoholic options?",
        answer: "We serve classic cocktails, signature drinks, beer, wine, and beautiful mocktails for non-drinking guests."
      },
      {
        question: "Can you help us create a custom cocktail menu?",
        answer: "Absolutely! We love creating menus tailored to your event’s theme and preferences."
      },
      {
        question: "Do you provide the bar, glassware, and other supplies?",
        answer: "We can provide a portable bar and bar supplies as part of your package. Disposable cups come standard but we can recommend rental partners for glassware."
      },
      {
        question: "Do your bartenders check IDs and serve responsibly?",
        answer: "Yes. Our bartenders are certified and trained in responsible service. We check IDs and reserve the right to refuse service to underage or visibly intoxicated guests."
      },
      {
        question: "Can you serve at any type of venue?",
        answer: "Yes! We can set up indoors or outdoors, even without a built-in bar. For outdoor events, we recommend a covered area."
      },
      {
        question: "Can you do events without bringing your portable bar?",
        answer: "Certainly! If your venue or home already has a built-in bar, you’re welcome to hire us for bartending service only. We can also provide our full bar supplies package: mixers, garnishes, ice, napkins, straws, and more depending on your needs. It’s all about creating the perfect setup for your event."
      },
    ]
  },
  {
    title: "📅 Booking & Planning",
    items: [
      {
        question: "What do I need to book with you?",
        answer: "A signed agreement and 20% deposit (30% for weddings) are required to secure your date."
      },
      {
        question: "How far in advance should I book?",
        answer: "No matter when you contact us (even last minute), we’ll do everything we can to accommodate your event and provide an unforgettable experience. We suggest booking 2-3 months ahead for bigger celebrations, especially for peak seasons."
      },
      {
        question: "How will I know how much alcohol to purchase?",
        answer: "We’ll give you a detailed shopping list based on guest count, preferences, and menu selection."
      },
      {
        question: "How much does alcohol usually cost?",
        answer: (
          <span>
            It depends on your guest count, how many hours we’re serving, and whether your crowd tends to be light or heavy drinkers. To help you estimate, we’ve created an easy-to-use tool. Check out our{' '}
            <a href="/alcohol-calculator" className="text-yellow-500 underline hover:text-yellow-600">Alcohol Calculator</a>.
          </span>
        ),
        // Plain-text version used for the FAQPage structured data
        answerText: "It depends on your guest count, how many hours we're serving, and whether your crowd tends to be light or heavy drinkers. To help you estimate, we've created an easy-to-use Alcohol Calculator tool on our website."
      },
      {
        question: "Do you offer consultations or tastings?",
        answer: "We’re happy to consult and help you design your perfect drink menu."
      },
      {
        question: "How many bartenders will we need?",
        answer: "We recommend one bartender per 50 guests, but this can vary depending on your event style."
      },
      {
        question: "What areas do you serve? Do you charge travel fees?",
        answer: "We’re based in Union County, NJ and serve surrounding areas. Travel fees may apply for events outside our standard radius (25 miles)."
      },
      {
        question: "Can you accommodate special requests or themes?",
        answer: "Absolutely! We love working with clients to create unique experiences, from themed cocktails, custom garnishes, and stylish decorations."
      },
      {
        question: "How long is the hire period? Is there a minimum?",
        answer: "We have a 4-hour minimum hire period to ensure quality service for your event. There is no maximum, we're happy to serve for as long as your celebration lasts!"
      }
    ]
  },
  {
    title: "🛠 Logistics",
    items: [
      {
        question: "How much space does the bar setup require?",
        answer: "We need at least a 6x6 ft flat, accessible area for setup."
      },
      {
        question: "How long do you need for setup and breakdown?",
        answer: "Setup requires about 1 hour. Breakdown takes 30–45 minutes."
      },
      {
        question: "What happens if it rains or there’s bad weather?",
        answer: "We’ll try to reschedule if notified 48+ hours in advance. If not, our standard cancellation policy applies. We recommend having a backup indoor location."
      },
    ]
  },
  {
    title: "💳 Payments & Policies",
    items: [
      {
        question: "What’s your payment and cancellation policy?",
        answer: "A 20% deposit (30% for weddings) is due at booking. The balance is due 14 days before your event. Cancellations more than 30 days out get a refund minus deposit; within 30 days, 50% of the total is due."
      },
      {
        question: "Are you insured?",
        answer: "Yes. We carry general and liquor liability insurance for your peace of mind."
      },
    ]
  }
];

const FaqAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      {faqCategories.map((category, catIndex) => (
        <div key={catIndex} className="mb-10">
          <h2 className="clinking-font text-3xl sm:text-4xl font-bold mb-6 px-3 py-2 inline-block rounded-md bg-[#ebe6d6] text-[#493423]">
            {category.title}
          </h2>
          {category.items.map((faq, index) => (
            <div key={index} className="mb-4 border-b border-gray-400">
              <button
                onClick={() => toggleAccordion(`${catIndex}-${index}`)}
                className="w-full text-left flex justify-between items-center py-4 bubbles-font text-xl sm:text-2xl font-medium text-gray-800 hover:text-yellow-500 transition"
              >
                {faq.question}
                <span>{activeIndex === `${catIndex}-${index}` ? "–" : "+"}</span>
              </button>
              {activeIndex === `${catIndex}-${index}` && (
                <div className="pb-4 text-gray-700 bubbles-font text-lg sm:text-xl">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </>
  );
};

export default FaqAccordion;
