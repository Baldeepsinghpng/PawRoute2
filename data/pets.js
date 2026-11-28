/**
 * PAWROUTE — Sample Client Pet Profiles Dataset
 * Illustrative Pet Care Records for Chandigarh Tricity (Chandigarh • Mohali • Panchkula)
 * =====================================================================
 * NOTICE: These profiles are illustrative sample records created to demonstrate
 * how mobile pet groomers track owner-reported pet temperament, coat history,
 * handling sensitivities, and routine care intervals in the PawRoute CRM.
 * PawRoute is an operational software platform and does not provide or verify
 * veterinary medical treatments.
 * =====================================================================
 */

const PAWROUTE_PETS = [
  {
    id: "pet-luna-golden",
    name: "Luna",
    species: "dog",
    breed: "Golden Retriever",
    age: "2.5 years",
    ageGroup: "young",
    gender: "Female",
    size: "Large (26 kg)",
    sizeGroup: "large",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: true,
    location: "Sector 8, Chandigarh",
    adoptionFee: 1499,
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Affectionate Golden Retriever who loves warm hydrobaths and brush-outs. Well-socialized in residential parks.",
    story: "Sample record for prototype demonstration. Luna represents a typical home-visit client residing in Sector 8, Chandigarh. Enjoys warm coat blowouts and requires routine de-shedding rake brush-outs during seasonal North Indian coat changes.",
    tags: ["Gentle Handling", "Hydrobath Accustomed", "De-shedding Regular", "Treat Motivated"],
    lifestyle: ["kid-friendly", "apartment-friendly", "house-with-yard"],
    compatibility: {
      kids: "Calm and friendly around children",
      dogs: "Sociable with familiar neighborhood dogs",
      cats: "Non-reactive with indoor household cats",
      energy: "Moderate (requires daily park walks)",
      homeType: "Independent floor or ground floor home"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Health Card (Rabies & Annual Boosters Indicated)",
      vetNotes: "Sample note: Owner reports healthy skin barrier, clean ears, silky double coat. Prefers slow blowout on sensitive back paws."
    }
  },
  {
    id: "pet-milo-tabby",
    name: "Milo",
    species: "cat",
    breed: "Domestic Shorthair Tabby",
    age: "1.5 years",
    ageGroup: "young",
    gender: "Male",
    size: "Medium (4.2 kg)",
    sizeGroup: "medium",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Phase 7, Mohali",
    adoptionFee: 1299,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Indoor apartment cat who responds best to waterless foam cleanses and gentle face and ear hygiene wipes.",
    story: "Sample record. Milo represents an indoor cat in Mohali whose guardians prefer low-stress home visits to avoid transit anxiety. Tolerates soft-bristle comb-outs and slow nail trimming when handled patiently in quiet surroundings.",
    tags: ["Calm Feline", "Waterless Foam", "Quiet Environment", "Indoor Only"],
    lifestyle: ["apartment-friendly", "first-time-parent"],
    compatibility: {
      kids: "Comfortable around calm older kids",
      dogs: "Prefers dog-free quiet rooms",
      cats: "Peaceful alongside resident cats",
      energy: "Low-to-moderate (playful in short bursts)",
      homeType: "Quiet apartment setting in Phase 7"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Feline Immunization Card",
      vetNotes: "Sample note: Owner reports clean teeth and ears. Best groomed with waterless foam and quiet voice reassurance."
    }
  },
  {
    id: "pet-jasper-collie",
    name: "Jasper",
    species: "dog",
    breed: "Indie Shepherd Mix",
    age: "3 years",
    ageGroup: "adult",
    gender: "Male",
    size: "Medium (19 kg)",
    sizeGroup: "medium",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Sector 14, Panchkula",
    adoptionFee: 1199,
    image: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Alert, active Indie mix with a resilient short coat that benefits from monthly de-shedding baths and paw care.",
    story: "Sample record. Jasper represents an energetic rescue dog living in Panchkula. His weather-resistant coat stays clean with routine deep baths, and his paw pads benefit from protective balm after outdoor park runs.",
    tags: ["Resilient Coat", "Bath Friendly", "Active Dog", "Loyal Nature"],
    lifestyle: ["house-with-yard"],
    compatibility: {
      kids: "Great with active families",
      dogs: "Friendly during organized play",
      cats: "High prey drive — best without cats",
      energy: "High (needs regular mental enrichment)",
      homeType: "House with enclosed yard or nearby park"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Annual Immunization Card",
      vetNotes: "Sample note: Athletic build, healthy skin barrier, clear eyes. Groomers note he enjoys towel rubdowns."
    }
  },
  {
    id: "pet-cleo-british",
    name: "Cleo",
    species: "cat",
    breed: "Persian Mix",
    age: "4 years",
    ageGroup: "adult",
    gender: "Female",
    size: "Small (3.8 kg)",
    sizeGroup: "small",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Sector 35, Chandigarh",
    adoptionFee: 1399,
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Plush-coated feline requiring routine sanitary trimming, eye-crease hygiene, and delicate line combing.",
    story: "Sample record. Cleo represents a long-coated feline client in Sector 35. Due to her dense coat, she benefits from bi-weekly combing sessions and gentle eye hygiene to avoid tear-staining and hair mats.",
    tags: ["Persian Care", "De-matting Regular", "Eye Hygiene", "Gentle Handler"],
    lifestyle: ["apartment-friendly"],
    compatibility: {
      kids: "Prefers calm, quiet surroundings",
      dogs: "Low tolerance for barking dogs",
      cats: "Peaceful alongside calm cats",
      energy: "Low (enjoys sunny window cushions)",
      homeType: "Quiet temperature-controlled apartment"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Feline Health Record",
      vetNotes: "Sample note: Eye crease cleaning recommended. Dense coat requires wide-tooth metal comb before washing."
    }
  },
  {
    id: "pet-barnaby-frenchie",
    name: "Barnaby",
    species: "dog",
    breed: "Pug & Frenchie Mix",
    age: "2 years",
    ageGroup: "young",
    gender: "Male",
    size: "Small (11.5 kg)",
    sizeGroup: "small",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Sector 70, Mohali",
    adoptionFee: 899,
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Compact, joyful companion who requires specialized facial fold cleansing, paw balm, and slow lukewarm baths.",
    story: "Sample record. Barnaby represents a brachycephalic client in Mohali. Groomers use hypoallergenic wipes for his facial skin folds to avoid moisture redness and apply paw butter to soothe dry pads.",
    tags: ["Facial Fold Care", "Paw Balm", "Short Coat", "Playful"],
    lifestyle: ["apartment-friendly", "first-time-parent"],
    compatibility: {
      kids: "Playful and friendly with kids",
      dogs: "Gets along well with all sizes",
      cats: "Curious, respectful of boundaries",
      energy: "Moderate (short morning and evening walks)",
      homeType: "Apartment or floor with AC"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Immunization Record",
      vetNotes: "Sample note: Facial fold hygiene required after baths. Keep room well-ventilated during blow-drying."
    }
  },
  {
    id: "pet-freya-husky",
    name: "Freya",
    species: "dog",
    breed: "Siberian Husky",
    age: "3.5 years",
    ageGroup: "adult",
    gender: "Female",
    size: "Large (23 kg)",
    sizeGroup: "large",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "MDC Sector 4, Panchkula",
    adoptionFee: 1499,
    image: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Double-coated Husky who benefits from high-velocity undercoat blowouts to stay cool in North Indian summers.",
    story: "Sample record. Freya represents an arctic breed in Panchkula. Her heavy double coat sheds heavily in transition seasons. Routine high-velocity blowouts and undercoat rakes keep her cool without ever shaving the guard hairs.",
    tags: ["Double Coat", "De-shedding Specialist", "Cooling Wash", "Vocal & Friendly"],
    lifestyle: ["house-with-yard"],
    compatibility: {
      kids: "Friendly and social with teenagers",
      dogs: "Pack-oriented, enjoys dog playmates",
      cats: "Not recommended around cats or small pets",
      energy: "High (needs energetic morning runs)",
      homeType: "Spacious house with secure boundary and air conditioning"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Annual Immunization Card",
      vetNotes: "Sample note: Thick double coat in good condition. Never shave double coat; routine blowouts essential."
    }
  },
  {
    id: "pet-oliver-kitten",
    name: "Oliver",
    species: "cat",
    breed: "Domestic Shorthair Kitten",
    age: "6 months",
    ageGroup: "puppy-kitten",
    gender: "Male",
    size: "Small (1.8 kg)",
    sizeGroup: "small",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Sector 10, Chandigarh",
    adoptionFee: 699,
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Young kitten building positive grooming associations through slow handling and gentle claw rounding.",
    story: "Sample record. Oliver represents a young kitten in Sector 10. Mobile groomers focus on slow handling, gentle ear checks, and rewarding him with lickable treats so future grooming visits remain calm and stress-free.",
    tags: ["Kitten Care", "Low-Stress Intro", "Claw Tidy", "Gentle Touch"],
    lifestyle: ["apartment-friendly", "first-time-parent"],
    compatibility: {
      kids: "Gentle with respectful children",
      dogs: "Can adapt to calm, trained dogs",
      cats: "Friendly with kitten playmates",
      energy: "Playful kitten energy",
      homeType: "Safe indoor apartment"
    },
    health: {
      vaccinated: true,
      spayedNeutered: false,
      microchipped: true,
      passport: "Owner-Reported Kitten Vaccination Series",
      vetNotes: "Sample note: Healthy growth curve, clear eyes. Groomers note positive response to slow handling."
    }
  },
  {
    id: "pet-bella-pip-rabbits",
    name: "Bella & Pip",
    species: "other",
    breed: "Holland Lop Pair",
    age: "1.5 years",
    ageGroup: "young",
    gender: "Pair (M/F)",
    size: "Small (1.6 kg each)",
    sizeGroup: "small",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Sector 21, Panchkula",
    adoptionFee: 599,
    image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Bonded rabbit pair booked for periodic dry comb-outs, scent gland checks, and nail filing.",
    story: "Sample record. Bella and Pip live indoors in Panchkula. Small prey animals require quiet handling without loud blowers. Groomers perform careful soft brush-outs and gentle nail trims on a floor mat.",
    tags: ["Bonded Pair", "Dry Grooming", "Nail Trim", "Silent Care"],
    lifestyle: ["apartment-friendly"],
    compatibility: {
      kids: "Gentle supervised interaction only",
      dogs: "Must be segregated from dogs and cats",
      cats: "Must be segregated from predator pets",
      energy: "Gentle hopping & daytime resting",
      homeType: "Indoor bunny-proofed apartment"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: false,
      passport: "Owner-Reported Small Pet Care Card",
      vetNotes: "Sample note: Clean scent glands, healthy hay-based diet. Handled strictly with silent dry grooming."
    }
  },
  {
    id: "pet-bruno-shepherd",
    name: "Bruno",
    species: "dog",
    breed: "German Shepherd Dog",
    age: "4 years",
    ageGroup: "adult",
    gender: "Male",
    size: "Large (34 kg)",
    sizeGroup: "large",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Aerocity, Mohali",
    adoptionFee: 1499,
    image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5455?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1589941013453-ec89f33b5455?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Loyal, disciplined German Shepherd benefiting from deep undercoat de-shedding and anti-tick botanical washes.",
    story: "Sample record. Bruno represents a family companion in Aerocity Mohali. He is very disciplined with handlers who project calm confidence. During humid monsoon weeks, he receives botanical neem rinses and thorough drying to prevent damp skin redness.",
    tags: ["Disciplined", "De-shedding Regular", "Anti-Tick Wash", "Large Breed"],
    lifestyle: ["house-with-yard"],
    compatibility: {
      kids: "Protective and gentle with his family",
      dogs: "Neutral around familiar dogs",
      cats: "Requires careful supervision around cats",
      energy: "Moderate-to-high (regular exercise required)",
      homeType: "Spacious house with garden"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Canine Immunization Record",
      vetNotes: "Sample note: Strong athletic build. Owner reports routine tick/flea topical prevention."
    }
  },
  {
    id: "pet-nala-calico",
    name: "Nala",
    species: "cat",
    breed: "Indian Calico Shorthair",
    age: "2 years",
    ageGroup: "young",
    gender: "Female",
    size: "Medium (3.6 kg)",
    sizeGroup: "medium",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Sector 18, Chandigarh",
    adoptionFee: 1199,
    image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Calm calico cat comfortable with waterless foam massage, ear cleaning, and careful claw rounding.",
    story: "Sample record. Nala represents an indoor feline in Sector 18. Her coat is short and sleek; groomers visit her home for stress-free seasonal brushing, gentle paw pad wiping, and ear sanitization.",
    tags: ["Gentle Feline", "Sleek Coat", "Indoor Star", "Purr Machine"],
    lifestyle: ["apartment-friendly"],
    compatibility: {
      kids: "Gentle with all age groups",
      dogs: "Tolerant of calm indoor dogs",
      cats: "Enjoys friendly feline company",
      energy: "Low (enjoys sunny resting spots)",
      homeType: "Comfortable apartment in Sector 18"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Feline Vaccination Record",
      vetNotes: "Sample note: Coat has healthy natural shine. Enjoys gentle chin scratches during grooming."
    }
  },
  {
    id: "pet-teddy-poodle",
    name: "Teddy",
    species: "dog",
    breed: "Shih Tzu & Poodle Mix",
    age: "1 year",
    ageGroup: "young",
    gender: "Male",
    size: "Small (6 kg)",
    sizeGroup: "small",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Sector 68, Mohali",
    adoptionFee: 1299,
    image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Fluffy companion who requires routine hand-scissor styling, sanitary trimming, and paw balm conditioning.",
    story: "Sample record. Teddy represents a curly-coated client in Mohali. Curly coats tend to develop mats behind ears without routine combing. Receives styled scissor haircuts and tear-stain clearing on a 4-week cadence.",
    tags: ["Curly Coat", "Scissor Styling", "Sanitary Trim", "Cuddle Bug"],
    lifestyle: ["apartment-friendly", "first-time-parent"],
    compatibility: {
      kids: "Playful and patient with kids",
      dogs: "Very social in dog parks",
      cats: "Playful, non-aggressive",
      energy: "Moderate (bouncy play followed by naps)",
      homeType: "Apartment or floor in Sector 68"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Vaccination Record",
      vetNotes: "Sample note: Coat soft and mat-free. Tear-stain management advised; clean muzzle carefully."
    }
  },
  {
    id: "pet-maya-black-cat",
    name: "Maya",
    species: "cat",
    breed: "Bombay Cat Mix",
    age: "3 years",
    ageGroup: "adult",
    gender: "Female",
    size: "Medium (4 kg)",
    sizeGroup: "medium",
    status: "Sample Profile",
    badge: "Sample Record",
    featured: false,
    location: "Sector 9, Chandigarh",
    adoptionFee: 1199,
    image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=900&q=80"
    ],
    summary: "Sample profile: Sleek, glossy black cat who enjoys warm waterless foam cleanses and gentle comb-outs.",
    story: "Sample record. Maya represents an observant, quiet feline in Sector 9. Appreciates calm, slow handling. Groomers use silent waterless techniques so she stays relaxed throughout routine coat conditioning and nail clipping.",
    tags: ["Glossy Coat", "Low-Stress Care", "Quiet Handler", "Calm Nature"],
    lifestyle: ["apartment-friendly"],
    compatibility: {
      kids: "Gentle with thoughtful family members",
      dogs: "Prefers dog-free quiet rooms",
      cats: "Peaceful alongside other cats",
      energy: "Low (loves warm window perches)",
      homeType: "Tranquil apartment home in Sector 9"
    },
    health: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      passport: "Owner-Reported Feline Health Card",
      vetNotes: "Sample note: Glossy fur, clean teeth. Groomer notes calm reaction to silent waterless grooming."
    }
  }
];

// Make available globally on window and export for module environments
if (typeof window !== "undefined") {
  window.PAWROUTE_PETS = PAWROUTE_PETS;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = PAWROUTE_PETS;
}
