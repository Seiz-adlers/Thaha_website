// Marketing and website copy for Thaha Enterprises.
// Company claims are limited to verified facts. Testimonials are placeholders (sample: true).

export type PageMeta = { title: string; description: string };

export type SeoCopy = {
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  pages: {
    home: PageMeta;
    products: PageMeta;
    estimator: PageMeta;
    projects: PageMeta;
    about: PageMeta;
    contact: PageMeta;
  };
};

export type TitleBody = { title: string; body: string };

export const seo: SeoCopy = {
  defaultTitle: "Thaha Enterprises | Natural Stone Supply & Installation, Bengaluru",
  titleTemplate: "%s | Thaha Enterprises",
  description:
    "Natural stone supply and installation from Bengaluru since 2000. Granite cobblestone paving, wall cladding, pebble work, slabs, kerbs and custom stone, delivered across India.",
  keywords: [
    "cobblestone paving Bangalore",
    "granite cobblestones Bengaluru",
    "driveway cobblestone Bangalore",
    "natural stone suppliers Bangalore",
    "wall cladding stone Bangalore",
    "stone cladding installation Bengaluru",
    "pebble stone landscaping Bangalore",
    "granite kerb stones Bangalore",
    "flamed granite slabs Bangalore",
    "box cut cobbles",
    "Magadi red granite cobbles",
    "grey granite cobblestone",
    "black granite cobbles",
    "stepping stones Bangalore",
    "stone benches and garden furniture Bangalore",
    "granite pergola and pillars",
    "natural stone supply across India",
    "cobblestone price per sq ft Bangalore",
  ],
  pages: {
    home: {
      title: "Natural Stone Supply & Installation in Bengaluru",
      description:
        "Premium natural stone solutions across India. Cobblestone paving, wall cladding, pebble work, slabs, kerbs and custom stone design, supplied and installed by Thaha Enterprises.",
    },
    products: {
      title: "Natural Stone Products",
      description:
        "Granite cobbles and pavers, wall cladding, landscape pebbles, 50–100 mm slabs, kerbs, steps, stone furniture and custom stone work. Supplied from Bengaluru, delivered across India.",
    },
    estimator: {
      title: "Cobblestone Cost Estimator",
      description:
        "Estimate the cost of granite cobblestone paving by stone, finish, thickness and area. Ex-factory rates with GST and fixing charges shown clearly.",
    },
    projects: {
      title: "Projects",
      description:
        "Driveways, courtyards, facades and landscapes in natural stone. A look at work supplied and installed by Thaha Enterprises.",
    },
    about: {
      title: "About Us",
      description:
        "Thaha Enterprises has worked with natural stone since 2000. Based in Bengaluru, we supply and install stone for homes, campuses, hotels and developers across India.",
    },
    contact: {
      title: "Contact",
      description:
        "Talk to Thaha Enterprises about your stone project. Call or WhatsApp +91 98451 16470, or email thahaenterprisesblr@gmail.com. Based in Bengaluru, Karnataka.",
    },
  },
};

export type HomeCopy = {
  hero: { eyebrow: string; title: string; subtitle: string };
  intro: { eyebrow: string; title: string; body: string[] };
  whyUs: { title: string; items: TitleBody[] };
  estimatorTeaser: { eyebrow: string; title: string; body: string };
  projectsTeaser: { eyebrow: string; title: string; body: string };
  industries: { title: string; items: TitleBody[] };
  cta: { title: string; body: string };
};

export const home: HomeCopy = {
  hero: {
    eyebrow: "Natural Stone Supply & Installation · Since 2000",
    title: "Stone that is laid to last",
    subtitle:
      "Granite cobbles, cladding, slabs and custom stone work. Sourced with care, installed by our own teams, and delivered across India from Bengaluru.",
  },
  intro: {
    eyebrow: "Supply • Installation • Custom Design",
    title: "One partner, from quarry to finish",
    body: [
      "Thaha Enterprises has worked with natural stone for more than 25 years. We supply granite cobblestones, wall cladding, pebbles, slabs, kerbs and stone furniture, and we install them with our own skilled teams.",
      "Every project starts with the site and the way the space will be used. We help you choose the right stone, finish and thickness, then manage supply, delivery and installation through to handover. One point of contact, start to end.",
    ],
  },
  whyUs: {
    title: "Why clients choose us",
    items: [
      {
        title: "Quality materials",
        body: "Stone is selected for colour, density and consistency before it leaves the yard. Premium sourcing is where good work begins.",
      },
      {
        title: "Skilled installation teams",
        body: "Experienced crews handle base preparation, levelling, patterns and jointing. The detail that keeps a surface true for years.",
      },
      {
        title: "Custom design solutions",
        body: "Special sizes, patterns, kerb profiles and one-off pieces. We work to your drawings or help you develop them.",
      },
      {
        title: "Pan-India supply",
        body: "Organised logistics from Bengaluru to sites across India. Material is packed and dispatched to suit your schedule.",
      },
      {
        title: "On-time delivery",
        body: "Clear timelines agreed at the quotation stage. We plan supply and installation so your site keeps moving.",
      },
      {
        title: "Quality assurance",
        body: "Material is checked at dispatch and work is inspected before handover. Standards are agreed, then kept.",
      },
    ],
  },
  estimatorTeaser: {
    eyebrow: "Cobblestone Estimator",
    title: "Know your cost before you call",
    body: "Choose a stone, finish, thickness and area to see an indicative cost. Rates are ex-factory, with GST and fixing charges shown separately.",
  },
  projectsTeaser: {
    eyebrow: "Projects",
    title: "Stone, in place",
    body: "Driveways, courtyards, facades and gardens. A selection of spaces shaped with natural stone.",
  },
  industries: {
    title: "Who we work with",
    items: [
      {
        title: "Villas & residences",
        body: "Driveways, entrance courts, garden paths and feature walls that age well with the home.",
      },
      {
        title: "Commercial buildings",
        body: "Hard-wearing paving and cladding for forecourts, entrances and facades with steady footfall.",
      },
      {
        title: "Hotels & resorts",
        body: "Natural textures for arrival courts, pool decks, pathways and landscaped grounds.",
      },
      {
        title: "Landscaping projects",
        body: "Stepping stones, pebble beds, stone circles and edging for landscape architects and garden designers.",
      },
      {
        title: "Institutions & campuses",
        body: "Durable walkways, kerbs, steps and seating for schools, colleges and large campuses.",
      },
      {
        title: "Builders & developers",
        body: "Reliable volume supply and installation for layouts, gated communities and common areas.",
      },
    ],
  },
  cta: {
    title: "Start your stone project",
    body: "Share your drawings, site photos or a rough idea. We will advise on stone, finish and quantity, and send a clear quotation.",
  },
};

export type ProcessCopy = { eyebrow: string; title: string; intro: string; steps: TitleBody[] };

export const process: ProcessCopy = {
  eyebrow: "How we work",
  title: "Six steps, one team",
  intro:
    "A clear process keeps a stone project on time and on budget. You deal with one team from the first conversation to the final walk-through.",
  steps: [
    {
      title: "Consultation & Assessment",
      body: "We discuss your requirements and, where needed, visit the site to understand levels, drainage, load and use.",
    },
    {
      title: "Material Selection",
      body: "We recommend stones, finishes and thicknesses that suit the space, and share samples so you can see and feel the material.",
    },
    {
      title: "Quotation & Planning",
      body: "You receive an itemised quotation covering material, GST, transport and fixing. Quantities and timelines are agreed up front.",
    },
    {
      title: "Supply & Delivery",
      body: "Material is prepared, checked and dispatched to your site, in Bengaluru or anywhere in India.",
    },
    {
      title: "Installation",
      body: "Our teams prepare the base, set out the pattern and lay the stone with care for levels, joints and finish.",
    },
    {
      title: "Final Inspection & Handover",
      body: "We inspect the completed work with you, attend to any details and hand over with simple care guidance.",
    },
  ],
};

export type CategoryCopy = {
  slug: string;
  name: string;
  tagline: string;
  description: string[];
  applications: string[];
  finishes: string[];
  highlights: string[];
  faqs: { q: string; a: string }[];
};

export const categories: CategoryCopy[] = [
  {
    slug: "cobbles-pavers",
    name: "Cobbles & Pavers",
    tagline: "Granite underfoot, built for traffic",
    description: [
      "Granite cobblestones are among the most durable paving materials available. Dense and weather-resistant, they carry vehicle loads, shed water through their joints and keep their character as they age.",
      "We supply hand-cut and box-cut cobbles in grey, black, multi red, yellow and other natural granites, in thickness bands from 40 to 100 mm. Laid in straight courses, fan patterns or circles, they suit driveways, courtyards and pathways alike.",
    ],
    applications: [
      "Driveways and car porches",
      "Courtyards and entrance courts",
      "Garden pathways and walkways",
      "Pool surrounds",
      "Commercial forecourts and drop-off areas",
      "Edging and banding for lawns and beds",
    ],
    finishes: ["Natural Hand Cut", "Machine Cut", "Flamed", "Bush Hammer", "Shot Blast (box-cut cobbles)"],
    highlights: [
      "Thickness bands of 40–60, 60–80 and 80–100 mm",
      "Box-cut cobbles in swan, flamed and shot-blast finishes",
      "Straight, fan and round laying patterns",
      "Supply only, or supply with installation",
    ],
    faqs: [
      {
        q: "Which thickness do I need for a driveway?",
        a: "For areas that take cars, we usually suggest 60–80 mm or 80–100 mm cobbles on a well-compacted base. Walkways and garden paths can use 40–60 mm. We confirm this after understanding your site and load.",
      },
      {
        q: "Are granite cobbles slippery when wet?",
        a: "Hand-cut cobbles have a naturally uneven surface, and flamed or bush-hammered finishes add texture for better grip. For slopes, ramps and pool areas, we recommend a textured finish.",
      },
      {
        q: "How is the price calculated?",
        a: "Cobbles are priced per square foot, ex-factory, by stone, finish and thickness. GST at 5% applies; transport and loading or unloading are extra. Fixing is ₹60 per sq ft for normal designs and ₹75 per sq ft for round designs.",
      },
    ],
  },
  {
    slug: "wall-cladding",
    name: "Wall Cladding",
    tagline: "Texture and depth for every wall",
    description: [
      "Natural stone cladding gives a wall weight, texture and a sense of permanence. It protects exterior surfaces from weather and brings a quiet, tactile quality to interiors.",
      "We supply and install cladding in granite and slate for facades, compound walls, feature walls and landscape walls. Sizes, finishes and joint details are chosen to suit the architecture, from clean modern lines to rustic split faces.",
    ],
    applications: [
      "Exterior facades and elevations",
      "Compound and boundary walls",
      "Interior feature walls",
      "Columns and pillars",
      "Garden and retaining walls",
      "Reception and lobby walls",
    ],
    finishes: ["Natural split face", "Machine cut", "Flamed", "Bush hammer", "Slate (natural cleft)"],
    highlights: [
      "Exterior and interior applications",
      "Granite and slate options",
      "Installation by experienced cladding teams",
      "Custom sizes and patterns on request",
    ],
    faqs: [
      {
        q: "Can stone cladding be used on interior walls?",
        a: "Yes. Thinner, lighter cladding works well for interior feature walls. We advise on the right stone and fixing method for the wall you have.",
      },
      {
        q: "Does exterior cladding need sealing?",
        a: "Granite is dense and does not strictly need sealing. A breathable sealer can help with staining and moss in damp, shaded areas. We will advise based on your site.",
      },
      {
        q: "Do you install cladding outside Bengaluru?",
        a: "We supply across India. Installation outside Bengaluru depends on project size and location, and we confirm it with your quotation.",
      },
    ],
  },
  {
    slug: "landscape-pebbles",
    name: "Landscape & Pebble Work",
    tagline: "Quiet detail for gardens and grounds",
    description: [
      "Stone gives a landscape structure. Stepping stones lead the eye and the foot, stone circles anchor a seating area, and slabs set in grass make paths that feel part of the garden.",
      "We supply and lay stepping stones, stone circles, slab-in-grass paving and decorative pebble work. Pebbles suit borders, dry beds, drainage channels and feature panels, and combine naturally with cobbles and slabs.",
    ],
    applications: [
      "Stepping-stone paths",
      "Stone circles and seating courts",
      "Slab-in-grass paving",
      "Pebble borders and dry beds",
      "Decorative pebble panels and inlays",
      "Drainage channels and tree surrounds",
    ],
    finishes: ["Natural", "Hand cut", "Machine cut", "Flamed", "Tumbled pebbles"],
    highlights: [
      "Pebble stone work for landscaping and decoration",
      "Stepping stones and stone circles to size",
      "Works with cobbles, slabs and kerbs",
      "Designs for villas, resorts and campuses",
    ],
    faqs: [
      {
        q: "Will stepping stones sink into a lawn over time?",
        a: "Not if they are set correctly. We lay them on a compacted base at the right level so the lawn can be mowed and the stones stay firm.",
      },
      {
        q: "Can pebbles be used where water collects?",
        a: "Yes. Pebble beds and channels help water drain and can be designed as a feature, not just a fix.",
      },
      {
        q: "Can you design a stone circle for my garden?",
        a: "Yes. Share the space and how you plan to use it, and we will propose size, stone and pattern.",
      },
    ],
  },
  {
    slug: "slabs-kerbs-steps",
    name: "Slabs, Kerbs & Steps",
    tagline: "Heavy-gauge granite for edges and levels",
    description: [
      "Thick granite slabs, kerbs and steps define how a space is entered, crossed and contained. They take heavy use and keep crisp edges for many years.",
      "We supply 50 mm slabs in swan and flamed finishes, granite slabs from 60 to 100 mm, and kerb stones for roads, driveways and landscape edges. Steps and treads are cut to size, with textured finishes where grip matters.",
    ],
    applications: [
      "Road and driveway kerbs",
      "Landscape and bed edging",
      "Outdoor steps and treads",
      "Heavy-duty paving slabs",
      "Thresholds, copings and landings",
      "Ramps and transitions",
    ],
    finishes: ["Swan (sawn)", "Flamed", "Bush hammer", "Machine cut", "Natural hand cut"],
    highlights: [
      "50 mm slabs in swan and flamed finishes",
      "Granite slabs from 60 to 100 mm",
      "Kerb stones in standard and custom profiles",
      "Cut-to-size steps and treads",
    ],
    faqs: [
      {
        q: "What is a swan finish?",
        a: "Swan, or sawn, is the clean, flat face left by the cutting saw. It is smooth and even. For outdoor steps and slopes, a flamed or bush-hammered finish gives better grip.",
      },
      {
        q: "Can kerbs be made to a custom size or profile?",
        a: "Yes. Share your drawings or required dimensions and we will confirm feasibility and price.",
      },
      {
        q: "Which slab thickness should I choose?",
        a: "50 mm suits pedestrian areas. For vehicle areas or longer spans, 60–100 mm slabs are more suitable. We recommend based on your use and base.",
      },
    ],
  },
  {
    slug: "stone-furniture",
    name: "Stone Furniture & Structures",
    tagline: "Solid pieces for open spaces",
    description: [
      "Stone furniture is built for the outdoors. Benches, tables and pillars in granite stand up to sun and rain with little care, and settle naturally into a garden or courtyard.",
      "We make stone benches, table sets, pergolas, gazebos and pillars to suit the setting. Each piece is sized and finished for its place, from a single garden bench to structures for resorts and campuses.",
    ],
    applications: [
      "Garden benches",
      "Stone table and seating sets",
      "Pergolas and gazebos",
      "Gate and entrance pillars",
      "Campus and park seating",
      "Resort and courtyard features",
    ],
    finishes: ["Machine cut", "Flamed", "Bush hammer", "Natural hand cut"],
    highlights: [
      "Benches and table sets in solid granite",
      "Pergolas, gazebos and pillars",
      "Sizes and finishes to your design",
      "Delivery and installation on site",
    ],
    faqs: [
      {
        q: "Can I choose the size of a bench or table?",
        a: "Yes. Most pieces are made to order, so size, stone and finish can be adjusted to your space.",
      },
      {
        q: "Do stone pieces need a foundation?",
        a: "Larger pieces such as pergolas, gazebos and pillars need a proper footing. Our team plans and installs this as part of the work.",
      },
      {
        q: "How do I care for stone furniture?",
        a: "Wash with water and a mild, pH-neutral cleaner. Avoid acids and harsh chemicals. Granite needs very little else.",
      },
    ],
  },
  {
    slug: "custom-stone",
    name: "Custom Stone Work",
    tagline: "Made to your drawing",
    description: [
      "Some projects need a piece that does not exist yet. A monument, a carved artefact, a special kerb profile or an unusual shape for a landscape.",
      "We take on custom stone requirements of many kinds. Share a drawing, a reference or an idea, and we will advise on the stone, the finish and what can be made, then supply and install it.",
    ],
    applications: [
      "Monuments and memorial stones",
      "Name stones and plaques",
      "Stone artefacts and features",
      "Special kerb and slate shapes",
      "Custom paving patterns",
      "One-off architectural elements",
    ],
    finishes: ["Polished", "Swan (sawn)", "Flamed", "Bush hammer", "Natural hand cut"],
    highlights: [
      "Custom designs for kerb, slate and special requirements",
      "Work from drawings, references or ideas",
      "Advice on stone and finish for each piece",
      "Supply and installation",
    ],
    faqs: [
      {
        q: "What do you need from me to quote for custom work?",
        a: "A drawing or sketch with dimensions, the intended location and any reference images. We will come back with suggestions and a quotation.",
      },
      {
        q: "Can you match an existing stone on site?",
        a: "Often, yes. Share photos or a sample and we will try to find the closest match in colour and finish.",
      },
      {
        q: "How long does custom work take?",
        a: "It depends on the size and complexity of the piece. The timeline is confirmed with your quotation.",
      },
    ],
  },
];

export type StoneCopy = {
  slug: string;
  name: string;
  tone: string;
  description: string;
  bestFor: string[];
};

export const stones: StoneCopy[] = [
  {
    slug: "grey",
    name: "Grey Cobble",
    tone: "Cool silver-grey",
    description:
      "A calm, even grey granite with a fine, speckled grain. It sits well with modern and traditional architecture and pairs easily with black or red for borders and patterns.",
    bestFor: ["Driveways", "Courtyards", "Pathways", "Contemporary homes"],
  },
  {
    slug: "black",
    name: "Black Cobble",
    tone: "Deep charcoal black",
    description:
      "A dark, dense granite that gives strong contrast and a formal, grounded look. Ideal for borders, bands and patterns, or as a bold surface on its own. Textured finishes soften the tone to a deep charcoal.",
    bestFor: ["Borders and banding", "Pattern work", "Entrance courts", "Modern landscapes"],
  },
  {
    slug: "multi-red",
    name: "Multi Red",
    tone: "Mixed red, pink and grey",
    description:
      "A lively granite with varied reds, pinks and grey through each piece. The natural variation gives large areas warmth and movement without looking busy.",
    bestFor: ["Large driveways", "Courtyards", "Resort pathways", "Rustic landscapes"],
  },
  {
    slug: "yellow",
    name: "Yellow Stone",
    tone: "Warm honey-yellow",
    description:
      "A warm, sunlit tone that brightens gardens and open courts. It brings a soft, natural feel and works well alongside lawns, planting and earthy materials.",
    bestFor: ["Garden paths", "Courtyards", "Pool surrounds", "Villa landscapes"],
  },
  {
    slug: "kallalli-sira",
    name: "Kallalli Sira",
    tone: "Natural grey with variation",
    description:
      "A natural granite with understated colour and gentle variation from piece to piece. A practical, honest choice for paving that should feel quiet and settled in its surroundings.",
    bestFor: ["Driveways", "Pathways", "Campus walkways", "Large paved areas"],
  },
  {
    slug: "magadi-red",
    name: "Magadi Red",
    tone: "Pinkish red",
    description:
      "A granite with a soft pinkish-red colour, long used for cobbles and kerbs. It gives paving a warm, classic character that mellows gracefully over time.",
    bestFor: ["Driveways", "Kerbs and edging", "Heritage-style courtyards", "Public walkways"],
  },
];

export type FinishCopy = { slug: string; name: string; short: string; description: string };

export const finishes: FinishCopy[] = [
  {
    slug: "hand-cut",
    name: "Natural Hand Cut",
    short: "Split by hand, naturally uneven",
    description:
      "Each cobble is split by hand, leaving a natural, slightly uneven face and irregular edges. It has a timeless, old-world look and good grip. Best for driveways, courtyards and heritage-style spaces.",
  },
  {
    slug: "machine-cut",
    name: "Machine Cut",
    short: "Clean edges, consistent sizes",
    description:
      "Cut by machine for straight edges, square corners and consistent dimensions. Laying is faster and joints are tighter, giving a crisp, contemporary surface. Pair with a textured top finish for outdoor grip.",
  },
  {
    slug: "flamed",
    name: "Flamed",
    short: "Heat-textured, slip-resistant",
    description:
      "A high-temperature flame is passed over the stone, making the surface crystals flake away. The result is a rough, slightly glittering texture with good slip resistance and a softened, natural colour. Well suited to outdoor paving, steps and pool areas.",
  },
  {
    slug: "bush-hammer",
    name: "Bush Hammer",
    short: "Evenly pitted, strong grip",
    description:
      "The surface is worked with a multi-pointed hammer to create a uniform, finely pitted texture. It gives strong grip and a more consistent, matte appearance than flamed. A good choice for ramps, steps and high-footfall public areas.",
  },
];

export type AboutCopy = { eyebrow: string; title: string; story: string[]; values: TitleBody[] };

export const about: AboutCopy = {
  eyebrow: "About Thaha Enterprises",
  title: "Working with stone since 2000",
  story: [
    "Thaha Enterprises has worked with natural stone since 2000, with a simple focus: good natural stone, laid well. More than 25 years on, that focus has not changed.",
    "Today we supply and install granite cobblestones, wall cladding, pebble work, slabs, kerbs, stone furniture and custom pieces. Our work covers villas, commercial buildings, hotels and resorts, campuses, landscaping projects and developer layouts, with supply and delivery across India.",
    "We believe stone should be chosen for its place and installed with patience. That means honest advice on material, clear quotations and teams who take care over the details that make a surface last.",
  ],
  values: [
    {
      title: "Material first",
      body: "We source and select stone carefully, because the finished surface can only be as good as the material.",
    },
    {
      title: "Craft in installation",
      body: "Base, levels, pattern and joints. Our teams treat each step as part of the finish.",
    },
    {
      title: "Clear dealings",
      body: "Itemised quotations, with GST, transport and fixing shown separately. No surprises at the end.",
    },
    {
      title: "Commitment to time",
      body: "We agree timelines up front and plan supply and installation to keep them.",
    },
  ],
};

export type Testimonial = { quote: string; name: string; role: string; sample: true };

export const testimonials: Testimonial[] = [
  {
    quote:
      "They helped us choose the stone for our driveway and the team laid it neatly. The work was finished as planned and the quotation was clear from the start.",
    name: "Homeowner",
    role: "Villa project, Bengaluru",
    sample: true,
  },
  {
    quote:
      "Good advice on finishes for the pathways and steps. Material arrived as agreed and the installation team was careful around existing planting.",
    name: "Landscape Architect",
    role: "Resort landscaping project",
    sample: true,
  },
  {
    quote:
      "Reliable supply of cobbles and kerbs for our common areas. Coordination was straightforward and the finish was consistent across the site.",
    name: "Project Manager",
    role: "Residential development",
    sample: true,
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "How are your prices calculated?",
    a: "Rates are ex-factory and depend on the stone, finish and thickness. GST at 5% is added. Transport and loading or unloading are charged extra. Fixing is quoted separately: ₹60 per sq ft for normal designs and ₹75 per sq ft for round designs.",
  },
  {
    q: "Do you visit the site before quoting?",
    a: "For installation projects, a site visit helps us assess levels, base and drainage. For supply-only orders, drawings, measurements and photos are usually enough. Contact us to arrange a visit.",
  },
  {
    q: "Do you install the stone, or only supply it?",
    a: "Both. We offer supply only, or supply with installation by our own skilled teams.",
  },
  {
    q: "Do you deliver outside Bengaluru?",
    a: "Yes. We supply and deliver natural stone across India. Transport is calculated by location and quantity and included in your quotation.",
  },
  {
    q: "Can I order custom sizes or shapes?",
    a: "Yes. Cobbles, slabs, kerbs, steps and special pieces can be cut to your requirements. Share dimensions or drawings and we will confirm.",
  },
  {
    q: "How long will my order take?",
    a: "Lead time depends on quantity, stone and finish. It is confirmed with your quote.",
  },
  {
    q: "How do I maintain natural stone paving?",
    a: "Sweep regularly and wash with water. For stains, use a mild, pH-neutral cleaner. Top up joint sand or fix loose joints when needed. Avoid acid-based cleaners.",
  },
  {
    q: "Should granite be sealed?",
    a: "Granite is dense and many outdoor installations perform well without sealing. A breathable, penetrating sealer can help resist oil stains and moss in damp or high-use areas. We advise case by case.",
  },
];

export type ContactCopy = { eyebrow: string; title: string; body: string; responseNote: string };

export const contact: ContactCopy = {
  eyebrow: "Contact",
  title: "Tell us about your project",
  body: "Call or WhatsApp +91 98451 16470, or email thahaenterprisesblr@gmail.com. Share your location, area, stone preference and any drawings or photos, and we will guide you on material, finish and cost.",
  responseNote:
    "We aim to respond promptly. For the quickest reply, message us on WhatsApp.",
};
