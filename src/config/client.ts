export const config = {

  // ── IDENTITY ──────────────────────────────────────
  businessName:  "Bushka Remodeling & Construction LLC",
  tagline:       "Bringing Your Vision to Life — Professional Remodeling & Custom Craftsmanship",
  description:   "Bushka Construction LLC is a fully licensed and insured general contractor providing high-quality residential renovations across New Jersey. We specialize in transforming kitchens, bathrooms, and basements with a focus on craftsmanship, honest pricing, and reliable project timelines.",
  established:   "",
  location:      "Garfield, NJ",
  license:       "",

  // ── BRAND ─────────────────────────────────────────
  colors: {
    bg:          "#FAFAFA",
    surface:     "#FFFFFF",
    surface2:    "#F3F4F6",
    border:      "#E5E7EB",
    accent:      "#2563EB", // Royal Blue
    accentDark:  "#1D4ED8",
    accentGlow:  "rgba(37, 99, 235, 0.15)",
    text:        "#111827",
    muted:       "#6B7280",
    white:       "#ffffff",
  },
  fonts: {
    display: "Oswald",
    body:    "DM Sans",
  },

  // ── CONTACT ───────────────────────────────────────
  phone:             "(201) 741-5713",
  phoneRaw:          "2017415713",
  email:             "contact@bushkaremodeling.com",
  address:           "26 Wood St, Garfield, NJ 07026",
  instagram:         "",
  facebook:          "",
  googleReviewLink:  "",

  // ── HOURS ─────────────────────────────────────────
  hours: [
    { day: "Monday",    time: "8:00 AM – 5:00 PM" },
    { day: "Tuesday",   time: "8:00 AM – 5:00 PM" },
    { day: "Wednesday", time: "8:00 AM – 5:00 PM" },
    { day: "Thursday",  time: "8:00 AM – 5:00 PM" },
    { day: "Friday",    time: "8:00 AM – 5:00 PM" },
    { day: "Saturday",  time: "Closed", closed: true },
    { day: "Sunday",    time: "Closed", closed: true },
  ],

  // ── NAV CTA ───────────────────────────────────────
  navCTA: {
    label: "Call for Estimate",
    href:  "tel:2017415713",
  },

  // ── STATS ─────────────────────────────────────────
  stats: [
    { value: "5.0★",  label: "Home Depot Recommended" },
    { value: "100%",  label: "Licensed & Insured" },
    { value: "12+",   label: "5-Star Reviews" },
    { value: "Clean", label: "Professional Precision" },
  ],

  // ── TRUST SIGNALS ─────────────────────────────────
  trust: [
    "Home Depot Recommended Contractor",
    "NJ Licensed General Contractor",
    "Fully Insured",
    "Polite, Clean & Stress-Free Process",
    "High-End Transformation & Custom Craftsmanship",
  ],

  // ── SERVICES ──────────────────────────────────────
  services: [
    {
      slug:        "kitchen-remodeling",
      name:        "Kitchen Remodeling",
      shortName:   "Kitchens",
      tagline:     "Transforming 1970s spaces into 21st-century culinary havens.",
      description: "From custom cabinetry installation to complex, specialized trim-work, we approach every kitchen remodel like a puzzle that demands absolute precision. We handle the heavy lifting while minimizing stress, bridging the gap between \"no idea where to start\" and a high-end, custom result.",
      image:       "/images/bushka/Kitchen1.webp",
      heroImage:   "/images/bushka/Kitchen3.webp",
      keywords:    "kitchen remodeling Garfield NJ, custom cabinets Bergen County, high end kitchen transformation NJ",
      features: [
        "Full kitchen remodels & modernization",
        "Expert cabinet installation & specialized trim-work",
        "Countertop & island integration",
        "Lighting & flooring upgrades",
        "Home Depot recommended installation",
        "Stress-free, clean process",
      ],
      cta: "Get a Kitchen Estimate",
      faq: [
        { q: "Do you handle custom trim work?", a: "Yes. Our clients often say each new set of cabinets is like a puzzle, and our specialized carpenters excel at the precise trim-work required to make it perfect." },
        { q: "Is the project timeline reliable?", a: "Absolutely. We pride ourselves on working quickly and diligently, respecting your home and schedule without ever sacrificing quality." },
        { q: "Do you only do partial kitchen upgrades?", a: "We specialize in the full project—floors, paint, cabinets, and specialized carpentry—ensuring a seamless start-to-finish transformation." },
      ],
    },
    {
      slug:        "bathroom-renovations",
      name:        "Bathroom Renovations",
      shortName:   "Bathrooms",
      tagline:     "Modern elegance meets exquisite craftsmanship.",
      description: "We turn dated, cramped bathrooms into luxurious, spa-like retreats. Whether you need a fresh vanity update or a full down-to-the-studs overhaul with custom shower enclosures, our dedicated team makes the process polite, clean, and completely transformative.",
      image:       "/images/bushka/Bathroom1.webp",
      heroImage:   "/images/bushka/Bathroom3_HIghpriority.webp",
      keywords:    "bathroom renovation Garfield NJ, bathroom remodel Bergen County, high end bathroom design NJ",
      features: [
        "Complete bathroom overhauls",
        "Custom tile and shower pans",
        "Modern vanity and fixture routing",
        "Waterproofing systems",
        "Upgraded flooring & lighting",
      ],
      cta: "Get a Bathroom Estimate",
      faq: [
        { q: "Do you protect the rest of my house during the remodel?", a: "Yes. We are known for our polite, clean approach. Minimizing dust and disruption throughout your home is a major priority for our team." },
        { q: "Can you reconfigure the layout of my bathroom?", a: "Yes, we handle full project scopes that include opening up spaces and improving the overall flow of your bathroom." },
      ],
    },
    {
      slug:        "full-home-remodels",
      name:        "Full Home Remodels",
      shortName:   "Remodels",
      tagline:     "A comprehensive overhaul for your entire living space.",
      description: "Overwhelmed by the scale of a total home renovation? Don't be. Bushka Remodeling tackles everything from floors to ceilings. We coordinate the multi-trade puzzle so you can enjoy a seamlessly updated, high-end 21st-century home.",
      image:       "/images/bushka/full_remodel_1.webp",
      heroImage:   "/images/bushka/full_remodel_2.webp",
      keywords:    "full home remodel Garfield NJ, whole house renovation Bergen County, interior contractor NJ",
      features: [
        "Multi-room interior overhauls",
        "Seamless design integration",
        "End-to-end project management",
        "Licensed and insured peace of mind",
      ],
      cta: "Plan Your Full Remodel",
      faq: [
        { q: "Can you coordinate specialized carpentry alongside painting and flooring?", a: "Absolutely. Our strength lies in managing the full project scope rather than just quick, singular fixes." },
      ],
    },
    {
      slug:        "flooring",
      name:        "New Flooring Installation",
      shortName:   "Flooring",
      tagline:     "The foundation of a beautiful modern room.",
      description: "Replace tired linoleum or worn carpets with premium hardwood, luxury vinyl plank, or custom tile. We ensure a perfectly level subfloor and flawless finishing across every square foot.",
      image:       "",
      heroImage:   "",
      keywords:    "hardwood flooring installation NJ, luxury vinyl plank Garfield NJ, tile installation Bergen County",
      features: [
        "Hardwood and engineered wood",
        "Luxury Vinyl Plank (LVP)",
        "Ceramic & porcelain tile",
        "Subfloor leveling and repair",
        "Custom baseboard integration",
      ],
      cta: "Get a Flooring Estimate",
      faq: [
        { q: "Do you install baseboards alongside new floors?", a: "Yes, our specialized carpentry handles all the baseboards and shoe moldings required for a polished finish." },
      ],
    },
    {
      slug:        "interior-painting",
      name:        "Interior Painting",
      shortName:   "Painting",
      tagline:     "Flawless finishes that redefine your space.",
      description: "Our meticulous painters provide crisp, clean, and perfect coverage for entire homes or single rooms. We don't just paint—we prep, patch, and protect your home to deliver a truly high-end aesthetic.",
      image:       "",
      heroImage:   "",
      keywords:    "interior painting contractor Garfield NJ, high end house painting Bergen County",
      features: [
        "Full house interior painting",
        "Drywall repair and spackling",
        "Trim and door painting",
        "Cabinet refinishing",
        "Clean, protective prep work",
      ],
      cta: "Get a Painting Estimate",
      faq: [
        { q: "Will I have to clean up after your painting crew?", a: "Never. Customer reviews consistently highlight how polite, friendly, and clean our crews are. We leave the area spotless." },
      ],
    },
    {
      slug:        "carpentry",
      name:        "General Carpentry & Repair",
      shortName:   "Carpentry",
      tagline:     "Precision woodwork down to the final millimeter.",
      description: "From solving complex crown molding puzzles to custom built-ins and essential repairs, our carpentry skills are unmatched. We don't do quick fixes; we perform lasting, high-end renovations.",
      image:       "",
      heroImage:   "",
      keywords:    "custom carpentry Garfield NJ, crown molding installation Bergen County, trim work NJ contractor",
      features: [
        "Specialized trim-work & molding",
        "Custom cabinet adjustments",
        "Built-in shelving & mantels",
        "Door & window casing",
        "Structural framing adjustments",
      ],
      cta: "Request Carpentry Services",
      faq: [
        { q: "What do you mean by 'specialized trim-work'?", a: "Every home has unique angles. Whether it's tricky crown molding or integrating new cabinets beautifully into an old wall, our carpentry provides a seamless, custom look." },
      ],
    },
  ],

  // ── PROCESS ───────────────────────────────────────
  process: [
    { step: "01", title: "Reach Out",        body: "Call us at (201) 741-5713 to discuss your project. Whether looking for a kitchen remodel or full home transformation, we provide honest, prompt advice." },
    { step: "02", title: "Site Assessment",  body: "We visit your property to evaluate the scale, understand your vision, and measure the space. This ensures our plan is precise and fully informed." },
    { step: "03", title: "Professional Build", body: "Our polite and diligent team gets to work. We specialize in clean, stress-free execution, treating your home as if it were our own." },
    { step: "04", title: "Vision Brought to Life", body: "We walk you through the transformed space—from flawless floors to perfectly installed cabinets and specialized trim—ensuring high-end custom results." },
  ],

  // ── TESTIMONIALS ──────────────────────────────────
  testimonials: [
    { text: "We had the great pleasure of having Bushka install our new cabinets as well as the specialized trim-work we also needed... each new set of cabinets is like a puzzle.", author: "Troy Wesselius", location: "New Jersey", stars: 5 },
    { text: "The two men who completed our cabinets were absolutely amazing and lovely! They worked hard and were so polite and friendly. They worked quickly and diligently.", author: "Amber Eichler", location: "New Jersey", stars: 5 },
    { text: "Adrian and team remodeled our kitchen, installed new floors, painted the entire house + more and we couldn't be happier with the results.", author: "Ryan Eland", location: "New Jersey", stars: 5 },
    { text: "When we redid our 1970's style kitchen to put it back into the 21st Century, we went to Home Depot... Bushka Construction was the company that Home Depot recommended.", author: "Steven Laub", location: "New Jersey", stars: 5 },
  ],

  // ── PROJECTS ──────────────────────────────────────
  projects: [
    { src: "/images/bushka/Kitchen1.webp", service: "Kitchen Remodeling", caption: "1970s to 21st Century Kitchen Conversion — Garfield, NJ" },
    { src: "/images/bushka/Bathroom1.webp", service: "Bathroom Renovations", caption: "Custom Modern Bathroom — Bergen County, NJ" },
    { src: "/images/bushka/kitchen2.webp", service: "Full Home Remodels", caption: "Whole House Paint & Flooring — Passaic, NJ" },
    { src: "/images/bushka/Kitchen3.webp", service: "Kitchen Remodeling", caption: "Luxury Kitchen Retrofit — Garfield, NJ" },
    { src: "/images/bushka/Bathroom2.webp", service: "Bathroom Renovations", caption: "Tile & Shower Updates — Saddle Brook, NJ" },
    { src: "/images/bushka/Kitchen4.webp", service: "Kitchen Remodeling", caption: "Specialized Trim-work — Hasbrouck Heights, NJ" },
  ],

  // ── ABOUT ─────────────────────────────────────────
  about: {
    headline: "Vision-To-Life Company. Polished and Contemporary.",
    story: [
      "Bushka Construction LLC is a fully licensed and insured general contractor providing high-quality residential renovations across New Jersey. We specialize in transforming kitchens, bathrooms, and basements with a focus on craftsmanship, honest pricing, and reliable project timelines.",
      "Are you overwhelmed by the scale of a remodel? We bridge the gap between having no idea where to start and achieving a high-end, custom result. We are proud to be a Home Depot-referred professional crew, a status that reflects our commitment to bringing your 1970s spaces into the 21st century.",
    ],
    image: "/images/bushka/kitchenrandom.webp",
    pillars: [
      { number: "01", title: "Home Depot Recommended", body: "Trusted by the biggest names in home improvement to deliver specialized cabinetry and professional remodels. Immediate institutional trust." },
      { number: "02", title: "Immaculate Process", body: "Our reviews say it all. We are polite, friendly, and diligently clean. Transforming a home doesn't have to mean living in chaos." },
      { number: "03", title: "Comprehensive Craftsmanship", body: "From specialized trim-work puzzles to new floors and painting, we tackle the full project scope with high-end custom results in mind." },
    ],
  },

  // ── ESTIMATE FORM ─────────────────────────────────
  estimateForm: {
    submitLabel:       "Request My Free Estimate",
    formspreeEndpoint: "https://formspree.io/f/YOUR_ID",
  },

  // ── SERVICE AREAS ─────────────────────────────────
  serviceAreas: [
    "Garfield", "Saddle Brook", "Lodi", "Passaic", "Wallington", "Elmwood Park",
    "Hackensack", "Teaneck", "Bogota", "Rochelle Park", "Maywood", "Paramus",
    "Fair Lawn", "Clifton", "Rutherford", "East Rutherford", "Wood-Ridge",
    "Carlstadt", "Lyndhurst", "Hasbrouck Heights", "Ridgefield Park", "Little Ferry",
    "River Edge", "Oradell", "New Milford", "Dumont", "Bergenfield", "Tenafly",
    "Englewood", "Fort Lee", "Cliffside Park"
  ],
};
