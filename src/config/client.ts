export const config = {

  // ── IDENTITY ──────────────────────────────────────
  businessName:  "Grand NJ Construction LLC",
  tagline:       "Free Estimate & Fully Insured — Siding · Roofing · Gutters · Masonry · Decks · Bathroom Reno",
  description:   "Grand NJ Construction LLC — licensed and insured home contractor serving Bergen and Hudson County, NJ. Siding, roofing, gutters, masonry, decks, bathroom renovation, basement finishing, and more. Dedicated in-house crew. Free estimates. Call (551) 222-5512.",
  established:   "2015",
  location:      "Cliffside Park, NJ",
  license:       "LIC#13VH12012200",

  // ── BRAND ─────────────────────────────────────────
  colors: {
    bg:          "#0f0f0f",
    surface:     "#1a1a1a",
    surface2:    "#222222",
    border:      "#2e2e2e",
    accent:      "#8B2030",
    accentDark:  "#6a1824",
    accentGlow:  "rgba(139, 32, 48, 0.22)",
    text:        "#f0f0f0",
    muted:       "#9a9a9a",
    white:       "#ffffff",
  },
  fonts: {
    display: "Oswald",
    body:    "DM Sans",
  },

  // ── CONTACT ───────────────────────────────────────
  phone:             "(551) 222-5512",
  phoneRaw:          "5512225512",
  email:             "info@grandnjconstruction.com",
  address:           "297 Grant Ave, Cliffside Park, NJ 07010",
  instagram:         "",
  facebook:          "",
  googleReviewLink:  "",

  // ── HOURS ─────────────────────────────────────────
  hours: [
    { day: "Monday",    time: "7:00 AM – 6:00 PM" },
    { day: "Tuesday",   time: "7:00 AM – 6:00 PM" },
    { day: "Wednesday", time: "7:00 AM – 6:00 PM" },
    { day: "Thursday",  time: "7:00 AM – 6:00 PM" },
    { day: "Friday",    time: "7:00 AM – 6:00 PM" },
    { day: "Saturday",  time: "8:00 AM – 4:00 PM" },
    { day: "Sunday",    time: "Closed", closed: true },
  ],

  // ── NAV CTA ───────────────────────────────────────
  navCTA: {
    label: "Free Estimate",
    href:  "/contact",
  },

  // ── STATS ─────────────────────────────────────────
  stats: [
    { value: "5.0★",  label: "Google Rating" },
    { value: "69",    label: "5-Star Reviews" },
    { value: "100%",  label: "Licensed & Insured" },
    { value: "Free",  label: "Written Estimates" },
  ],

  // ── TRUST SIGNALS ─────────────────────────────────
  trust: [
    "NJ Licensed Contractor",
    "Fully Insured",
    "Free Written Estimates",
    "Dedicated In-House Crew",
    "Same-Day Response",
  ],

  // ── SERVICES ──────────────────────────────────────
  services: [
    {
      slug:        "siding",
      name:        "Siding",
      shortName:   "Siding",
      tagline:     "New siding changes everything.",
      description: "Siding protects your home from moisture and improves curb appeal dramatically. We install and replace high-quality siding on single and multi-family homes throughout the area.",
      image:       "/images/grand_assets/siding.webp",
      heroImage:   "/images/grand_assets/siding.webp",
      keywords:    "siding installation Bergen County NJ, siding replacement Cliffside Park, vinyl siding contractor NJ",
      features: [
        "Siding installation & replacement",
        "Fiber cement siding",
        "Full siding tear-off and disposal",
        "Partial section replacement",
        "Soffit and fascia installation",
        "House wrap and weather barrier",
      ],
      cta: "Get a Siding Estimate",
      faq: [
        { q: "What siding materials do you install?", a: "Vinyl, fiber cement, and wood. Vinyl is most popular for NJ homes — low maintenance, durable, and cost-effective." },
        { q: "How long does a siding project take?", a: "A typical single-family home takes 3–7 days depending on size and existing condition." },
        { q: "Can you replace just damaged sections?", a: "Yes. If the rest of your siding is in good shape, we can match the profile and color to replace only damaged sections." },
        { q: "Does new siding improve energy efficiency?", a: "It can — especially with insulated siding or proper house wrap. We'll advise what makes sense for your home." },
      ],
    },
    {
      slug:        "roofing",
      name:        "Roofing",
      shortName:   "Roofing",
      tagline:     "Protection starts at the top.",
      description: "Full roof tear-offs, replacements, and repairs using premium materials. We work on all NJ residential roofing — from aging asphalt shingles to storm-damaged areas that need immediate attention.",
      image:       "/images/grand_assets/Roof_1.webp",
      heroImage:   "/images/grand_assets/Roof_3.webp",
      keywords:    "roofing contractor Cliffside Park NJ, roof replacement Bergen County, roof repair NJ",
      features: [
        "Full roof tear-off and replacement",
        "Emergency roof repair",
        "Storm damage assessment and repair",
        "Premium architectural shingle installation",
        "Flat roof systems",
        "Underlayment and ice & water shield",
      ],
      cta: "Get a Roofing Estimate",
      faq: [
        { q: "How long does a roof replacement take?", a: "Most single-family homes in Bergen County take 1–2 days for a full tear-off and replacement." },
        { q: "What roofing materials do you use?", a: "We primarily install GAF and CertainTeed architectural shingles. We'll walk you through options and help you pick what's right for your home and budget." },
        { q: "Will you inspect my roof before the estimate?", a: "Yes — always. We come out, assess the current condition, and give you a written estimate. No pressure, no obligation." },
        { q: "Do you handle gutters as part of a roof job?", a: "We can. Gutter removal and reinstallation is often included or can be added to the same project." },
        { q: "My roof is leaking right now — can you help today?", a: "Call us at (551) 222-5512. We're known for same-day and next-day response across Bergen and Hudson County." },
      ],
    },
    {
      slug:        "gutters",
      name:        "Gutters",
      shortName:   "Gutters",
      tagline:     "Keep water where it belongs.",
      description: "Gutters that fail don't just annoy you — they cause foundation damage, basement flooding, and rotted fascia. We repair, replace, and upgrade gutters across the tri-county area.",
      image:       "/images/grand_assets/Gutters.webp",
      heroImage:   "/images/grand_assets/Gutters.webp",
      keywords:    "gutter installation Bergen County NJ, gutter replacement Cliffside Park, gutter guard installation NJ",
      features: [
        "Seamless aluminum gutter installation",
        "Gutter repair and resealing",
        "Gutter guard installation",
        "Downspout extensions and redirecting",
        "Fascia board repair and replacement",
        "Gutter cleaning",
      ],
      cta: "Get a Gutter Estimate",
      faq: [
        { q: "How often should gutters be cleaned?", a: "Twice a year — late fall after leaves drop, and once in spring. More often if you have many trees nearby." },
        { q: "What are gutter guards and should I get them?", a: "Gutter guards prevent debris from entering. They don't eliminate cleaning entirely, but significantly reduce how often you need to deal with clogs." },
        { q: "Do you install seamless gutters?", a: "Yes — seamless aluminum gutters are our standard for all replacements. Fewer seams means fewer leak points." },
        { q: "What causes gutters to pull away from the house?", a: "Usually failed or rotted fascia boards, or improper slope. We fix the underlying cause, not just the symptom." },
        { q: "My gutters overflow but aren't clogged — what's wrong?", a: "Likely improper pitch or undersized gutters. We can re-slope existing gutters or upgrade to a larger profile." },
      ],
    },
    {
      slug:        "masonry",
      name:        "Masonry",
      shortName:   "Masonry",
      tagline:     "Brick, stone, and concrete — built to last.",
      description: "We specialize heavily in staircase repairs, front steps rebuilds, and full repointing jobs. Our masonry crew handles all the complex brick and concrete work NJ homes need. Built strong, designed beautifully.",
      image:       "/images/grand_assets/stair_replacement_after.webp",
      heroImage:   "/images/grand_assets/Stairs_after_1.webp",
      keywords:    "masonry contractor Bergen County NJ, staircase repair NJ, front steps rebuild Cliffside Park, brick repointing NJ",
      features: [
        "Front steps and staircase repair",
        "Brick repointing and tuckpointing",
        "Full staircase rebuilding",
        "Paver installation and resetting",
        "Retaining walls",
        "Concrete stoops and walkways",
      ],
      cta: "Get a Masonry Estimate",
      faq: [
        { q: "Do you repair cracked or failing front steps?", a: "Yes — this is our strongest area of expertise. From patching cracks to complete stair replacements, we do it all." },
        { q: "What is tuckpointing / repointing?", a: "Removing deteriorated mortar between bricks and replacing it with fresh mortar. Essential for preventing water intrusion into your walls." },
        { q: "Do you install pavers?", a: "Yes, both new installs and resetting lifted or sunken pavers. A properly set paver job includes the right base to stay put over time." },
        { q: "How do I know if my brickwork needs repointing?", a: "If the mortar looks crumbled, recessed more than 1/4 inch, or you can flick pieces out with a key — it's time." },
      ],
    },
    {
      slug:        "decks",
      name:        "Decks",
      shortName:   "Decks",
      tagline:     "Outdoor living at its best.",
      description: "Extend your living space outdoors with a custom-built deck. We design, build, and repair wood and composite decks that transform your backyard into an outdoor oasis.",
      image:       "/images/grand_assets/Deck_1.webp",
      heroImage:   "/images/grand_assets/Deck_2.webp",
      keywords:    "deck builder Bergen County NJ, composite deck installation, outdoor living NJ",
      features: [
        "Custom deck design and build",
        "Composite decking (Trex, etc.)",
        "Pressure-treated wood decks",
        "Deck repair and resurfacing",
        "Railing installation",
        "Stair and stringer construction",
      ],
      cta: "Get a Deck Estimate",
      faq: [
        { q: "Do you install composite decking?", a: "Yes, we highly recommend composite decking for its durability, low maintenance, and longevity." },
        { q: "Do you repair existing decks?", a: "Yes, we can replace rotted boards, reinforce the structure, or update the railings to extend the life of your deck." },
        { q: "Do you handle permits for a new deck?", a: "We can assist with providing the necessary plans and details required for your local building department." },
      ],
    },
    {
      slug:        "bathroom-reno",
      name:        "Bathroom Renovation",
      shortName:   "Bathrooms",
      tagline:     "Beautiful, functional, modern baths.",
      description: "From simple updates to complete down-to-the-studs remodels, we build beautiful and durable bathrooms that increase the value of your home.",
      image:       "/images/grand_assets/bathroom.webp",
      heroImage:   "/images/grand_assets/bathroom.webp",
      keywords:    "bathroom renovation Bergen County NJ, bathroom remodel Cliffside Park",
      features: [
        "Full bathroom remodels",
        "Custom tile work and showers",
        "Vanity and fixture installation",
        "Waterproofing and backer board",
        "Flooring installation",
        "Tub to shower conversions",
      ],
      cta: "Get a Bathroom Estimate",
      faq: [
        { q: "How long does a bathroom remodel take?", a: "Depending on the complexity, typically 2-3 weeks for a full remodel." },
        { q: "Do you handle plumbing and electrical?", a: "We coordinate all necessary plumbing and electrical work to ensure the project runs smoothly." },
        { q: "Can you help layout the design?", a: "Yes, we work with you to plan a cohesive and functional layout." },
      ],
    },
    {
      slug:        "basement-finishing",
      name:        "Basement Finishing",
      shortName:   "Basements",
      tagline:     "Maximize your home's potential.",
      description: "Turn your underutilized basement into a functional living space. We handle full basement finishing projects, from framing and drywall to flooring and final trim.",
      image:       "/images/grand_assets/basement.webp",
      heroImage:   "/images/grand_assets/basement.webp",
      keywords:    "basement finishing Bergen County NJ, basement renovation Cliffside Park, finished basements NJ",
      features: [
        "Full basement finishing",
        "Framing and drywall installation",
        "Drop ceilings or finished ceilings",
        "Egress window installation",
        "Moisture management",
        "Flooring and trim work",
      ],
      cta: "Get a Basement Estimate",
      faq: [
        { q: "Do you handle basement waterproofing?", a: "Yes, it is critical to ensure the basement is dry before finishing. We address any moisture issues first." },
        { q: "How much value does a finished basement add?", a: "A finished basement usually provides an excellent return on investment by significantly increasing livable square footage." },
        { q: "Can we add a bathroom to the basement?", a: "Absolutely. Adding a basement bathroom is a common part of our finishing projects." },
      ],
    },
    {
      slug:        "chimney-repair",
      name:        "Chimney Repair",
      shortName:   "Chimney",
      tagline:     "Leaks, cracks, and liner failures — fixed right.",
      description: "From small cracks to full liner replacements, we handle every chimney problem NJ homes face. Water is a chimney's worst enemy — don't ignore early warning signs.",
      image:       "/images/grand_assets/chimeney1.webp",
      heroImage:   "/images/grand_assets/chimeney1.webp",
      keywords:    "chimney repair Cliffside Park NJ, chimney liner installation Bergen County, chimney leak repair NJ",
      features: [
        "Chimney liner installation & replacement",
        "Crown and cap repair",
        "Tuckpointing & mortar joint repair",
        "Flashing repair around chimney base",
        "Water leak investigation & waterproofing",
        "Full chimney rebuilds",
      ],
      cta: "Get a Chimney Estimate",
      faq: [
        { q: "How do I know if my chimney needs repair?", a: "Cracked mortar, spalling brick, water stains on your ceiling, or a smoky smell when the fireplace isn't in use are all warning signs." },
        { q: "What is a chimney liner and do I need one?", a: "A liner protects your masonry and keeps combustion gases from entering the home. If yours is cracked or missing, it's a safety issue." },
        { q: "Can you repair a chimney in winter?", a: "Yes — we work year-round. Waiting until spring usually means more damage and a bigger repair." },
      ],
    },
  ],

  // ── PROCESS ───────────────────────────────────────
  process: [
    { step: "01", title: "Call or Submit",   body: "Call (551) 222-5512 or fill out the form. We respond same-day or next-day — no waiting a week to hear back." },
    { step: "02", title: "Free Estimate",    body: "We come to your home, assess the job, and provide a written estimate. No obligation, no pressure, no surprises later." },
    { step: "03", title: "We Get to Work",   body: "Our in-house crew shows up on time, works clean, and keeps you updated throughout the entire process." },
    { step: "04", title: "Done Right",       body: "We walk the completed job with you. We don't consider it finished until you're completely satisfied." },
  ],

  // ── TESTIMONIALS ──────────────────────────────────
  testimonials: [
    { text: "Wow they did an amazing job on my front steps definitely will use them again.", author: "Bledar Zunce", location: "New Jersey", stars: 5 },
    { text: "The team did a great job for my front steps. Editing this review since looks like I cannot write another one.", author: "Joan Shen", location: "New Jersey", stars: 5 },
    { text: "From the initial contact for Service until job completion, the customer service and professionalism is second none! As a special need customer, the project manager extended his tremendous compassion in assist me in everywhere possible. From time arrangement to project adjustment of customize needs, the outstanding work done by the team and their crew, every detail exhibited their professional skills and background.", author: "Jamie Yeh", location: "New Jersey", stars: 5 },
    { text: "The project manager and his crew were fabulous. Very good response time and excellent work. Would highly recommend. Left the area spotless.", author: "Laurie Evanchick", location: "New Jersey", stars: 5 },
    { text: "I had my steps done by this company. Highly recommended. The crew was very on point.", author: "KOKI Berdyna", location: "New Jersey", stars: 5 },
    { text: "I had the best experience with this company they did an excellent job on replacing my chimney. They gave us the best price and the best quality. Definitely will recommend this company.", author: "Kushtrim Kusho", location: "New Jersey", stars: 5 },
    { text: "We recently had a chimney liner installation done in Cliffside Park, NJ, and the service was outstanding! The crew was professional, knowledgeable, and respectful of our home. They made the whole process smooth and stress-free. Highly recommend calling them.", author: "Nurie Zunce", location: "Cliffside Park, NJ", stars: 5 },
    { text: "We had the pleasure of working with the crew recently for our concrete stairs—they did an excellent and very clean job. Definitely will recommend for any future jobs.", author: "Hector Hernandez", location: "New Jersey", stars: 5 },
    { text: "Great experience from start to finish! I needed urgent front steps repair in North Bergen, and they came out the next day. They fixed cracks, repointed the bricks, and now the steps look brand new. Reliable, affordable, and professional masonry services!", author: "Gonzalo Saloj", location: "North Bergen, NJ", stars: 5 },
    { text: "I had a fantastic experience with this steps company and couldn’t be happier with the results. From the start, their team was professional, friendly, and easy to work with. They took the time to understand exactly what I wanted and offered helpful suggestions to make the design even better. The quality of the work is outstanding.", author: "Bleona Duka", location: "New Jersey", stars: 5 },
    { text: "It was a pleasure working with Grand NJ Construction. The project manager was great and knew what he was doing he explained everything and followed everything he said he would do I love how my new chimney looks. Definitely will use this company for other projects.", author: "Maria Quevedo", location: "New Jersey", stars: 5 },
    { text: "The project manager is a great guy and his crew did excellent work repairing some damaged sections of my gutters.", author: "David Stearns", location: "New Jersey", stars: 5 },
  ],

  // ── PROJECTS ──────────────────────────────────────
  projects: [
    { src: "/images/grand_assets/stair_replacement_after.webp", service: "Masonry",       caption: "Front steps rebuild — Fort Lee, NJ" },
    { src: "/images/grand_assets/siding.webp",                  service: "Siding",        caption: "Siding installation — Edgewater, NJ" },
    { src: "/images/grand_assets/Roof_3.webp",                  service: "Roofing",       caption: "Full roof replacement — Cliffside Park, NJ" },
    { src: "/images/grand_assets/Deck_1.webp",                  service: "Decks",         caption: "Custom Deck — Fairview, NJ" },
    { src: "/images/grand_assets/Gutters.webp",                 service: "Gutters",       caption: "Seamless gutter install — Teaneck, NJ" },
    { src: "/images/grand_assets/basement.webp",                service: "Basements",     caption: "Basement finishing — North Bergen, NJ" },
    { src: "/images/grand_assets/chimeney1.webp",               service: "Chimney",       caption: "Chimney repair — Englewood, NJ" },
    { src: "/images/grand_assets/LowSteps_1.webp",              service: "Masonry",       caption: "Paver installation — Hackensack, NJ" },
    { src: "/images/grand_assets/roof_2.webp",                  service: "Roofing",       caption: "Emergency roof repair — Ridgefield, NJ" },
    { src: "/images/grand_assets/Entrance_After.webp",          service: "Masonry",       caption: "Brick repointing — Union City, NJ" },
    { src: "/images/grand_assets/Deck_2.webp",                  service: "Decks",         caption: "Composite decking — Leonia, NJ" },
    { src: "/images/grand_assets/Stairs_after_1.webp",          service: "Masonry",       caption: "Staircase repair — Bergenfield, NJ" },
  ],

  // ── ABOUT ─────────────────────────────────────────
  about: {
    headline: "Quality Craftsmanship on Every Job.",
    story: [
      "Grand NJ Construction LLC is a boots-on-the-ground home services company based in Cliffside Park, NJ. We operate with a dedicated in-house crew—you're not hiring a company that subcontracts your job to whoever's available.",
      "We specialize in siding, roofing, gutters, masonry, decks, bathroom renovation, and basement finishing for homeowners across Bergen, Hudson, Essex, and Passaic County. Most of our calls come from neighbors who got burned by someone else and needed the job done right the second time.",
    ],
    image: "/images/grand_assets/Company_Van.png",
    pillars: [
      { number: "01", title: "Dedicated In-House Crew", body: "We don't send a random crew and disappear. We are hands-on every job. That personal accountability is why our reviews look the way they do." },
      { number: "02", title: "Licensed & Insured",     body: "NJ Licensed Contractor LIC#13VH12012200. Fully insured on every job. You're protected from day one." },
      { number: "03", title: "Written Estimates Only", body: "No verbal quotes that change at billing. Every estimate is itemized and in writing before we begin our work." },
    ],
  },

  // ── ESTIMATE FORM ─────────────────────────────────
  estimateForm: {
    submitLabel:       "Request My Free Estimate",
    formspreeEndpoint: "https://formspree.io/f/YOUR_ID",
  },

  // ── SERVICE AREAS ─────────────────────────────────
  serviceAreas: [
    "Cliffside Park", "Fairview", "Fort Lee", "Edgewater", "Ridgefield",
    "Ridgefield Park", "Palisades Park", "Leonia", "Englewood", "Englewood Cliffs",
    "Teaneck", "Hackensack", "Bogota", "Tenafly", "Bergenfield",
    "Dumont", "New Milford", "River Edge", "Paramus", "Maywood",
    "Rochelle Park", "Hasbrouck Heights", "Wood-Ridge", "Moonachie", "Little Ferry",
    "Lodi", "Garfield", "Wallington", "Rutherford", "East Rutherford",
    "Carlstadt", "Lyndhurst",
    "North Bergen", "Weehawken", "Union City", "West New York", "Guttenberg",
    "Secaucus", "Jersey City", "Hoboken", "Bayonne", "Kearny", "Harrison",
    "Newark", "Belleville", "Nutley", "Bloomfield", "Montclair",
    "Clifton", "Passaic",
  ],
};
