export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceProcessStep = {
  title: string;
  description: string;
};

export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  description: string;
  outcomes: string[];
  includes: string[];
  idealFor: string[];
  process: ServiceProcessStep[];
  heroImage: string;
  gallery: string[];
  related: string[];
  faqs: ServiceFaq[];
};

const enquiryProcess: ServiceProcessStep[] = [
  {
    title: "Share your vehicle",
    description:
      "Send the make and model, your Stoke-on-Trent area or postcode, and what you would like to improve.",
  },
  {
    title: "Confirm the scope",
    description:
      "DR Detailing can confirm the suitable service and exactly what is included before a booking is agreed.",
  },
  {
    title: "Arrange the mobile detail",
    description:
      "Agree a date and location for the mobile service. The wider service radius is still to be confirmed by the business.",
  },
  {
    title: "Review the finish",
    description:
      "Review the completed work and ask what ongoing care is appropriate for the vehicle.",
  },
];

export const services: Service[] = [
  {
    slug: "mobile-detailing",
    title: "Mobile Detailing",
    eyebrow: "Care brought to you",
    shortDescription:
      "A considered reset, inside and out, delivered at your location in Stoke-on-Trent.",
    description:
      "From a thorough deep clean to focused interior and exterior care, every mobile detail is shaped around the vehicle in front of us. Share its condition and the finish you want; the exact scope is agreed before the booking.",
    outcomes: [
      "A thoroughly cleaned, better-presented vehicle",
      "Exterior and interior attention agreed around the vehicle's needs",
      "Mobile convenience within the confirmed service area",
    ],
    includes: [
      "Mobile detailing and valeting options",
      "Deep-clean options reflected across DR Detailing's portfolio",
      "An agreed scope before the booking",
    ],
    idealFor: [
      "Vehicles needing a deeper reset than a routine clean",
      "Owners who value a mobile service",
      "Exterior, interior or combined detailing enquiries",
    ],
    process: enquiryProcess,
    heroImage: "/media/gallery/defender-front.jpg",
    gallery: [
      "/media/gallery/defender-front.jpg",
      "/media/gallery/defender-cabin.jpg",
      "/media/gallery/bmw-x6m-front.jpg",
      "/media/gallery/urus-interior-front.jpg",
    ],
    related: ["paint-correction", "ceramic-coatings", "maintenance"],
    faqs: [
      {
        question: "Is DR Detailing mobile?",
        answer:
          "Yes. DR Detailing publicly describes the business as a mobile detailer in Stoke-on-Trent. Confirm your postcode when requesting a quote, as a wider service radius has not been published here.",
      },
      {
        question: "What does a mobile detail include?",
        answer:
          "Bookings are shaped around the vehicle and may include valeting, deep cleaning, polishing, paint enhancement, wax, ceramic coatings or maintenance. Your quote will set out the agreed work clearly.",
      },
      {
        question: "Are prices available online?",
        answer:
          "No approved price list has been supplied for this website. Request a quote for confirmed service and price information.",
      },
    ],
  },
  {
    slug: "paint-correction",
    title: "Paint Correction",
    eyebrow: "Refine the finish",
    shortDescription:
      "Machine polishing, paint enhancement and correction work focused on a clearer, more refined finish.",
    description:
      "Reduce visible swirls and dullness, then restore clarity, depth and gloss. The suitable level of enhancement or correction is agreed after the paintwork has been considered, with realistic outcomes set before work begins.",
    outcomes: [
      "A clearer, more refined paint appearance",
      "Visible defects reduced where the paintwork safely allows",
      "A correction plan matched to the vehicle rather than a blanket promise",
    ],
    includes: [
      "Machine-polishing or paint-correction work agreed for the vehicle",
      "Paint-enhancement and polishing options where suitable",
      "A confirmed scope before work begins",
    ],
    idealFor: [
      "Paintwork that looks dull or lacks clarity",
      "Vehicles with visible swirls or light defects",
      "Owners preparing a finish for further protection",
    ],
    process: [
      {
        title: "Show the paintwork",
        description:
          "Share clear photos and describe the areas you would like DR Detailing to assess.",
      },
      {
        title: "Agree the correction plan",
        description:
          "Confirm the appropriate level of polishing or correction and the realistic aim for the finish.",
      },
      {
        title: "Refine by machine",
        description:
          "Complete the agreed machine-polishing work, with the scope set before the booking.",
      },
      {
        title: "Discuss protection",
        description:
          "Ask whether wax, a ceramic coating or maintenance care is suitable after refinement.",
      },
    ],
    heroImage: "/media/gallery/machine-polish-bmw-01.jpg",
    gallery: [
      "/media/gallery/machine-polish-bmw-01.jpg",
      "/media/gallery/machine-polish-bmw-04.jpg",
      "/media/gallery/machine-polish-bmw-05.jpg",
      "/media/gallery/machine-polish-bmw-07.jpg",
    ],
    related: ["ceramic-coatings", "mobile-detailing", "maintenance"],
    faqs: [
      {
        question: "Will paint correction remove every scratch?",
        answer:
          "Paint correction can reduce or remove many visible defects, but the safe result depends on the paint and depth of the damage. The realistic target will be agreed after the vehicle is assessed.",
      },
      {
        question: "Is paint enhancement available?",
        answer:
          "Yes. Paint enhancement and polishing are available, with the appropriate level agreed for the vehicle.",
      },
      {
        question: "Can protection be added afterwards?",
        answer:
          "DR Detailing publicly offers wax and ceramic coatings. Ask which option and preparation are suitable for your vehicle when requesting a quote.",
      },
    ],
  },
  {
    slug: "ceramic-coatings",
    title: "Ceramic Coatings",
    eyebrow: "Protect the finish",
    shortDescription:
      "Ceramic-coating work paired with the preparation agreed for the vehicle.",
    description:
      "Protect a properly prepared finish and make regular care more straightforward. Preparation is matched to the vehicle; the coating, expected durability and aftercare are confirmed clearly with the quote.",
    outcomes: [
      "A coated exterior finish following the agreed preparation",
      "A protection option for owners seeking more than wax",
      "Preparation and coating scope confirmed for the individual vehicle",
    ],
    includes: [
      "Ceramic-coating application",
      "Preparation agreed for the vehicle and its paintwork",
      "Confirmed product and aftercare details before booking",
    ],
    idealFor: [
      "Owners looking for a ceramic protection option",
      "Vehicles receiving paint enhancement or correction",
      "Finishes that will be supported by suitable maintenance care",
    ],
    process: [
      {
        title: "Share the vehicle",
        description:
          "Send the vehicle details, current condition and what you want from a coating.",
      },
      {
        title: "Confirm preparation",
        description:
          "Agree the cleaning and any polishing or correction required before application.",
      },
      {
        title: "Apply the coating",
        description:
          "Complete the agreed preparation and ceramic-coating application.",
      },
      {
        title: "Follow confirmed aftercare",
        description:
          "Use the product-specific cure and care instructions supplied for the coating selected.",
      },
    ],
    heroImage: "/media/gallery/audi-rs3-front.jpg",
    gallery: [
      "/media/gallery/audi-rs3-front.jpg",
      "/media/gallery/audi-rs3-wheel.jpg",
      "/media/gallery/audi-rs3-rear.jpg",
      "/media/gallery/audi-rs3-foam.jpg",
    ],
    related: ["paint-correction", "maintenance", "mobile-detailing"],
    faqs: [
      {
        question: "Which ceramic coating does DR Detailing use?",
        answer:
          "The coating product, stated durability and aftercare will be confirmed before you book, so the protection and preparation are clear.",
      },
      {
        question: "Does the paint need polishing first?",
        answer:
          "The required preparation depends on the vehicle and desired finish. DR Detailing also offers paint enhancement, polishing and correction; the suitable scope should be agreed before booking.",
      },
      {
        question: "Is there a coating warranty?",
        answer:
          "Any product-specific warranty or terms will be confirmed with your quote before work is booked.",
      },
    ],
  },
  {
    slug: "maintenance",
    title: "Maintenance Details",
    eyebrow: "Keep the finish consistent",
    shortDescription:
      "Regular-care detailing for vehicles already being kept to a high standard.",
    description:
      "Keep a well-presented vehicle looking consistent between deeper details. Maintenance can be arranged on an agreed schedule of up to four weeks for suitable vehicles.",
    outcomes: [
      "A clean, well-presented finish between deeper details",
      "Regular attention based on an agreed maintenance scope",
      "A practical route for vehicles already under ongoing care",
    ],
    includes: [
      "An agreed maintenance-clean scope",
      "Exterior or interior attention confirmed for the visit",
      "Interval and eligibility confirmed before booking",
    ],
    idealFor: [
      "Vehicles already kept to a high standard",
      "Owners seeking regular mobile care",
      "Follow-up care after a deeper detail or protection service",
    ],
    process: enquiryProcess,
    heroImage: "/media/gallery/rolls-spectre-rear.jpg",
    gallery: [
      "/media/gallery/rolls-spectre-rear.jpg",
      "/media/gallery/rolls-spectre-arrival.jpg",
      "/media/gallery/aston-front-three-quarter.jpg",
      "/media/gallery/aston-rear.jpg",
    ],
    related: ["mobile-detailing", "paint-correction", "ceramic-coatings"],
    faqs: [
      {
        question: "How often can I book maintenance?",
        answer:
          "DR Detailing's Instagram profile describes maintenance as “up to 4 weeks”. Confirm the applicable interval and eligibility for your vehicle when requesting a quote.",
      },
      {
        question: "Is maintenance the same as a deep clean?",
        answer:
          "The public posts describe maintenance cleans and deep cleans separately. Ask DR Detailing to confirm which scope suits the current condition of your vehicle.",
      },
      {
        question: "Can I start with maintenance straight away?",
        answer:
          "Eligibility has not been published. Share the vehicle's condition when enquiring so DR Detailing can confirm whether maintenance or a deeper initial service is appropriate.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
