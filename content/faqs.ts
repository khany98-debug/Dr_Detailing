import { services } from "./services";

export type Faq = {
  question: string;
  answer: string;
};

export const homeFaqs: Faq[] = [
  {
    question: "Where is DR Detailing based?",
    answer:
      "DR Detailing provides mobile service in Stoke-on-Trent. Share your postcode when enquiring so availability for your location can be confirmed.",
  },
  {
    question: "What services does DR Detailing offer?",
    answer:
      "Services include mobile detailing and valeting, polishing, paint enhancement, paint correction, wax, ceramic coatings, maintenance details and interior deep cleans.",
  },
  {
    question: "Can DR Detailing come to me?",
    answer:
      "Yes. Mobile detailing is central to the business's public description. Share your location when requesting a quote so availability can be confirmed.",
  },
  {
    question: "How do I get a price?",
    answer:
      "Request a quote with your vehicle, location and the work you are interested in. No approved public price list has been supplied for this website.",
  },
  {
    question: "Do you offer maintenance details?",
    answer:
      "Yes. Maintenance is listed publicly, and DR Detailing has shared maintenance work on vehicles including an Aston Martin, Mercedes G63 and Rolls-Royce Spectre. The Instagram biography describes maintenance as “up to 4 weeks”; confirm the applicable interval when booking.",
  },
  {
    question: "Do you offer paint correction and ceramic coatings?",
    answer:
      "Yes. DR Detailing offers both. The suitable correction scope, coating product, stated durability, aftercare and any product terms will be confirmed with your quote.",
  },
  {
    question: "Which products or coating brands do you use?",
    answer:
      "No approved brand list has been supplied for this website. Ask for the exact products, coating details and aftercare information with your quote.",
  },
];

export const serviceFaqs: Record<string, Faq[]> = Object.fromEntries(
  services.map((service) => [service.slug, service.faqs]),
);
