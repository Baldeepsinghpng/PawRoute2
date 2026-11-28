/**
 * PAWROUTE — Configuration & Services Dataset
 * Early-Stage SaaS Platform for Independent Mobile Pet Groomers in India
 * Pilot Focus: Chandigarh Tricity (Chandigarh • Mohali • Panchkula)
 * =====================================================================
 * NOTICE: The service packages and pricing below are illustrative sample
 * configurations created for prototype demonstration. In production, each
 * independent mobile pet groomer and salon configures their own rates,
 * package inclusions, and service territory.
 * =====================================================================
 */

const PAWROUTE_CONFIG = {
  // Business & Pilot Operations Details
  salon: {
    name: "PawRoute",
    tagline: "The smarter way to run a mobile pet grooming business in India",
    city: "Chandigarh Tricity",
    serviceArea: "Chandigarh, Mohali & Panchkula (Pilot Focus Area)",
    address: "Early-Stage Prototype • Chandigarh Tricity Pilot",
    phone: "contact@pawroute.in (Email Support)",
    tollFree: "Early Access Program",
    email: "contact@pawroute.in",
    registrationNumber: "Early-Stage Prototype Preview • Not Yet Live Commercial Service",
    currency: "₹",
    currencyCode: "INR",
    openingHours: "Standard Dispatch Windows: 8:30 AM – 7:30 PM",
    emergencyContact: "Direct Emergency Vet Directory (In-App Concept)"
  },

  // Illustrative Service Packages (Sample Configurable Menu)
  // Categories: "dogs", "cats", "addons"
  // Note: All rates are sample estimates for prototype review.
  services: [
    {
      id: "dog-full-groom",
      name: "Complete Mobile Grooming Session",
      category: "dogs",
      badge: "Sample Package",
      price: 1499,
      autoshipPrice: 1299,
      duration: "approx. 90-120 min",
      shortDescription: "Sample comprehensive grooming session tailored for home-visit setups and mobile grooming vans.",
      included: [
        "Warm water hydrobath or gentle cleansing organic wash",
        "High-velocity blow-dry & thorough coat de-shedding",
        "Breed-standard haircut or hygienic sanitary trim",
        "Nail clipping & soothing organic paw-pad butter",
        "Ear cleansing & refreshing natural coat mist"
      ]
    },
    {
      id: "dog-bath-brush",
      name: "Essential Bath & De-Shed",
      category: "dogs",
      badge: "Sample Package",
      price: 899,
      autoshipPrice: 764,
      duration: "approx. 60 min",
      shortDescription: "Sample maintenance wash for regular coat upkeep, post-walk cleaning, and dust removal.",
      included: [
        "Deep-cleansing hypoallergenic neem and aloe vera bath",
        "High-velocity blow-dry to release loose undercoat",
        "Sanitary, paw, and facial eye-clearing tidy",
        "Precision nail trim & outer ear check",
        "Leave-in botanical conditioning mist"
      ]
    },
    {
      id: "puppy-intro",
      name: "Puppy First-Groom Gentle Intro",
      category: "dogs",
      badge: "Sample Package",
      price: 699,
      autoshipPrice: 594,
      duration: "approx. 45 min",
      shortDescription: "Sample calm, low-stress introduction to water, blowers, and handling for puppies up to 6 months.",
      included: [
        "Lukewarm soothing tearless bath & gentle towel dry",
        "Face, paw, and sanitary hygiene trim",
        "Nail tip rounding and smoothing",
        "Positive reinforcement with treat intervals",
        "Milestone grooming summary card for pet parents"
      ]
    },
    {
      id: "cat-groom",
      name: "Quiet Feline Spa & Coat Care",
      category: "cats",
      badge: "Sample Package",
      price: 1299,
      autoshipPrice: 1104,
      duration: "approx. 60-75 min",
      shortDescription: "Sample low-stress feline grooming specialized for sensitive cats, conducted in a calm setting.",
      included: [
        "Waterless foam cleanse or calm warm cat-safe bath",
        "Precision comb-out & gentle de-matting treatment",
        "Sanitary & belly hygiene trim (as needed)",
        "Nail cap inspection and precision trimming",
        "Gentle facial and ear hygiene wipe"
      ]
    },
    {
      id: "deshed-deluxe",
      name: "Summer De-Shedding & Cooling Care",
      category: "dogs",
      badge: "Sample Package",
      price: 1199,
      autoshipPrice: 1019,
      duration: "approx. 75 min",
      shortDescription: "Sample undercoat removal treatment for double-coated breeds navigating North Indian summer heat.",
      included: [
        "Enzymatic de-shedding wash & cooling conditioner",
        "High-velocity blow-out of dead, trapped undercoat",
        "Precision undercoat rake and slicker brush-out",
        "Protective paw-pad balm against rough pavement",
        "Ear sanitization & breath-freshening oral spray"
      ]
    },
    {
      id: "addon-tick-flea",
      name: "Botanical Anti-Tick & Flea Rinse",
      category: "addons",
      badge: "Sample Add-on",
      price: 399,
      autoshipPrice: 339,
      duration: "approx. 20 min",
      shortDescription: "Sample natural neem, eucalyptus, and lemongrass rinse to relieve itching and deter seasonal parasites.",
      included: [
        "Targeted botanical anti-tick bath soak",
        "Soothing skin-barrier coat massage",
        "Post-rinse fine tick-comb check and reporting"
      ]
    },
    {
      id: "addon-nails-ears",
      name: "Pawdicure & Paw-Pad Butter Massage",
      category: "addons",
      badge: "Sample Add-on",
      price: 299,
      autoshipPrice: 254,
      duration: "approx. 15 min",
      shortDescription: "Sample paw pad restoration treatment for rough concrete surfaces, plus precision nail grinding.",
      included: [
        "Precision nail clip & smooth dremel grind",
        "Organic kokum butter and beeswax paw massage",
        "Gentle outer ear cleansing"
      ]
    },
    {
      id: "addon-teeth",
      name: "Enzymatic Dental Hygiene",
      category: "addons",
      badge: "Sample Add-on",
      price: 349,
      autoshipPrice: 296,
      duration: "approx. 15 min",
      shortDescription: "Sample non-invasive oral hygiene to reduce plaque buildup and freshen breath.",
      included: [
        "Gentle plaque removal & gum hygiene wipe",
        "Enzymatic natural oral gel application",
        "Peppermint and green tea breath freshening mist"
      ]
    }
  ],

  // Frequently Asked Questions (Accurate Product Stage Context)
  faqs: [
    {
      question: "What is PawRoute?",
      answer: "PawRoute is an early-stage mobile-first operations and booking software platform being developed for independent mobile pet grooming businesses in India. It aims to unite customer management, pet care histories, route scheduling, and service billing into one intuitive mobile workspace."
    },
    {
      question: "Does PawRoute support both home-visit and van-based pet groomers?",
      answer: "Yes. PawRoute is architected to support both operational models. Home-visit groomers will benefit from portable equipment packing checklists, client amenity verification, and two-wheeler route buffers. Van-based operators gain vehicle maintenance logs, water and power hookup notes, and society entry clearance coordination."
    },
    {
      question: "Why is Chandigarh Tricity the focus of this prototype?",
      answer: "The Chandigarh Tricity (Chandigarh, Mohali, and Panchkula) has high pet ownership rates and dense residential sector layouts, making it an ideal geographic market to pilot locality-based route clustering and mobile groomer workflows."
    },
    {
      question: "Are the prices shown on this website real commercial rates?",
      answer: "No. All prices shown across this prototype (e.g. ₹899, ₹1,499) are illustrative sample figures for demonstration purposes. In PawRoute 2.0, every grooming business will independently set and configure their own pricing, packages, and service areas."
    },
    {
      question: "What is the planned AI Pet Intelligence Assistant?",
      answer: "Our future technology vision includes an AI Pet Intelligence Assistant. It is designed to analyze historical grooming notes, breed coat characteristics, seasonal weather patterns, and pet temperaments to help groomers anticipate matting, recommend ideal de-shedding intervals, and prepare personalized care tips. Please note that this feature is currently in architectural design and planned for Phase 4."
    },
    {
      question: "Does PawRoute verify veterinary records or provide clinical services?",
      answer: "No. PawRoute is strictly an operational software platform for pet groomers. Pet health, temperament, and immunization information stored on the platform is owner-reported data intended to help groomers deliver safe, low-stress handling. PawRoute does not provide veterinary medical services or clinical verification."
    },
    {
      question: "What stage is PawRoute currently in?",
      answer: "PawRoute is an early-stage software concept currently represented by this interactive frontend prototype. We are preparing to pilot the platform with early partner groomers in the Chandigarh Tricity to validate workflows before launching full production services."
    }
  ]
};

// Make available globally on window and export for module environments
if (typeof window !== "undefined") {
  window.PAWROUTE_CONFIG = PAWROUTE_CONFIG;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = PAWROUTE_CONFIG;
}
