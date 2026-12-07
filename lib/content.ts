/**
 * Single source of truth for every piece of copy and image path on the page.
 * Edit here — no strings are hard-coded in the components.
 */

export const company = {
  name: "Micron Elastomers Pvt., Ltd",
  shortName: "Micron Elastomers",
  location: "Chennai, Tamil Nadu",
  established: 1982,
  phone: "08047657706",
  phoneHref: "tel:08047657706",
  logo: "/images/logo.png",
} as const;

export const seo = {
  title:
    "Rubber Products and EPDM Rubber Products Manufacturer | Micron Elastomers Pvt., Ltd, Chennai",
  description:
    "Micron Elastomers Pvt., Ltd - Rubber Products, EPDM Rubber Products & Automotive Rubber Profiles Manufacturer from Chennai, Tamil Nadu, India",
} as const;

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Know Us", href: "#about" },
  { label: "Our Product Range", href: "#products" },
  { label: "Contact Us", href: "#contact" },
];

export const hero = {
  headline:
    "Rubber Products, EPDM Rubber Products & Automotive Rubber Profiles Manufacturer",
  subtext: "From Chennai, Tamil Nadu, India. Established 1982.",
  primaryCta: { label: "Get Quote", href: "#contact" },
  secondaryCta: { label: "Our Product Range", href: "#products" },
} as const;

export type Slide = { name: string; image: string };

/** Hero slider, also used as the names in the scrolling marquee. */
export const heroSlides: Slide[] = [
  {
    name: "EPDM Rubber For Aluminium Windows",
    image: "/images/hero-aluminium-windows.jpg",
  },
  {
    name: "Rubber Extrusion Profile",
    image: "/images/hero-extrusion-profile.jpg",
  },
  { name: "EPDM Rubber Gasket", image: "/images/hero-epdm-gasket.jpg" },
  {
    name: "EPDM Window Profiles For Railway Industry",
    image: "/images/hero-railway-window.jpg",
  },
  { name: "Bus Body Door Profiles", image: "/images/hero-bus-door.jpg" },
];

export const featuredProducts: string[] = heroSlides.map((slide) => slide.name);

export const about = {
  eyebrow: "Know Us",
  heading: "Manufacturing rubber profiles in Chennai since 1982.",
  paragraphs: [
    "With the vision to make our clientele satisfied, we, Micron Elastomers Private Limited, were established in the year 1982 as a manufacturer and supplier of Rubber Products and Profiles. Designed and manufactured by executing exceptional ideas, we have brought forward Rubber Products, EPDM Rubber and Automotive Rubber Profiles, under the gamut of our best-in-class products. These offerings are characterized by qualitative characteristics of dimensional accuracy, durability, sturdy design and are widely used in automobile & construction industries.",
    "Being a reckoned name, we are engaged in manufacturing and supplying Rubber Products and Profiles. Owing to high-strength, durable designs and excellent functionality attributes, our products have gained enviable reputation in the market base.",
  ],
} as const;

export type Fact = { label: string; value: string };

export const factsheet: Fact[] = [
  { label: "Nature of Business", value: "Manufacturer" },
  { label: "Company CEO", value: "S. Senthil Dilip" },
  { label: "Total Number of Employees", value: "11 to 25 People" },
  { label: "Legal Status of Firm", value: "Limited Company" },
  { label: "Annual Turnover", value: "5 - 25 Cr" },
  { label: "Size of Premises", value: "10800 square feet" },
  { label: "GST Registration Date", value: "01-07-2017" },
  { label: "GST No.", value: "33AABCM4779L1Z3" },
  { label: "CIN No.", value: "U25199TN1982PTC009326" },
];

export type ProductItem = {
  name: string;
  /** Lead photo shown as the row thumbnail. */
  image: string;
  /** Every photo the manufacturer publishes for this product. */
  gallery: string[];
};

export type ProductCategory = {
  id: string;
  category: string;
  count: number;
  /** Category lead photo shown at the top of the card. */
  image: string;
  items: ProductItem[];
};

export type GalleryImage = { src: string; name: string };

export const productsIntro =
  "We are amongst the leading manufacturers and suppliers of a qualitative range of Rubber Products, EPDM Rubber, Automotive Rubber Profiles, Rubber Beadings and EPDM Architectural Gaskets. Our products are extensively demanded by clients owing to its high quality and effective usage.";

export const productCategories: ProductCategory[] = [
  {
    id: "rubber-products",
    category: "Rubber Products",
    count: 8,
    image: "/images/cat-rubber-products.jpg",
    items: [
      {
        name: "Rubber Extrusion Profile",
        image: "/images/products/rubber-extrusions.jpg",
        gallery: ["/images/products/rubber-extrusions.jpg","/images/products/rubber-extrusion-profile.jpg","/images/products/rubber-extrusion-profile-2.jpg"],
      },
      {
        name: "Glazing Rubber Beading",
        image: "/images/products/glazing-rubber.jpeg",
        gallery: ["/images/products/glazing-rubber.jpeg","/images/products/railway-glazing-rubber.jpg","/images/products/glazing-rubber.jpg","/images/products/glazing-rubber-2.jpg"],
      },
      {
        name: "Decoupling Rubber for Train Railways",
        image: "/images/products/decoupling-rubber.jpg",
        gallery: ["/images/products/decoupling-rubber.jpg","/images/products/decoupling-rubber-for-train-railways.jpeg"],
      },
      {
        name: "EPDM Rubber Cord",
        image: "/images/products/rubber-cords.jpg",
        gallery: ["/images/products/rubber-cords.jpg","/images/products/rubber-glazing.jpg","/images/products/flocked-glass-run-channel.jpg"],
      },
      {
        name: "Rubber Corner Moulding",
        image: "/images/products/rubber-corner-moulding.jpg",
        gallery: ["/images/products/rubber-corner-moulding.jpg","/images/products/rubber-corner-moulding-2.jpg","/images/products/glass-rubber-beadings.jpg"],
      },
      {
        name: "Nylon Flocked Channels",
        image: "/images/products/nylon-flocked-channels.jpg",
        gallery: ["/images/products/nylon-flocked-channels.jpg","/images/products/nylon-flocked-channels-2.jpg","/images/products/nylon-flocked-channels.jpeg"],
      },
      {
        name: "Flocked Glass Run Channel",
        image: "/images/products/flocked-glass-run-channel-2.jpg",
        gallery: ["/images/products/flocked-glass-run-channel-2.jpg","/images/products/flocked-glass-run-channel-3.jpg","/images/products/flocked-glass-run-channel.png"],
      },
      {
        name: "Rubber Glazing Profiles",
        image: "/images/products/rubber-glazing.jpeg",
        gallery: ["/images/products/rubber-glazing.jpeg","/images/products/structural-rubber-glazing.jpg","/images/products/rubber-glazing-2.jpg"],
      },
    ],
  },
  {
    id: "epdm-rubber-products",
    category: "EPDM Rubber Products",
    count: 7,
    image: "/images/cat-epdm-rubber-products.jpg",
    items: [
      {
        name: "EPDM Rubber For Aluminium Windows",
        image: "/images/products/epdm-rubber-for-aluminium-windows.jpg",
        gallery: ["/images/products/epdm-rubber-for-aluminium-windows.jpg","/images/products/epdm-rubber-for-upvc-windows-doors.jpg","/images/products/epdm-rubber-for-aluminium-windows-2.jpg","/images/products/epdm-rubber-for-aluminium-windows-3.jpg"],
      },
      {
        name: "EPDM Rubber for Solar Panel",
        image: "/images/products/epdm-rubber-for-solar-panel.jpg",
        gallery: ["/images/products/epdm-rubber-for-solar-panel.jpg","/images/products/solar-panel-epdm-rubber.jpg","/images/products/epdm-rubber-for-solar-panel-2.jpg","/images/products/epdm-rubber-for-solar-panel-3.jpg"],
      },
      {
        name: "EPDM Rubber Tube",
        image: "/images/products/epdm-rubber-tube.jpg",
        gallery: ["/images/products/epdm-rubber-tube.jpg","/images/products/epdm-rubber-tube.jpeg","/images/products/epdm-rubber-tube-2.jpg"],
      },
      {
        name: "Microwave Cured EPDM Rubbers for UPVC Windows",
        image: "/images/products/microwave-cured-epdm-rubbers-for-upvc-windows.jpg",
        gallery: ["/images/products/microwave-cured-epdm-rubbers-for-upvc-windows.jpg","/images/products/microwave-cured-epdm-rubber.jpg","/images/products/microwave-cured-epdm-rubbers-for-upvc-windows-2.jpg","/images/products/microwave-cured-epdm-rubbers-for-upvc-windows-3.jpg"],
      },
      {
        name: "EPDM Spline Rubber",
        image: "/images/products/epdm-spline-rubber.jpg",
        gallery: ["/images/products/epdm-spline-rubber.jpg","/images/products/epdm-spline-rubber-2.jpg","/images/products/epdm-spline-rubber-3.jpg"],
      },
      {
        name: "EPDM Gasket For UPVC Windows & Doors",
        image: "/images/products/epdm-gasket-for-upvc-windows-doors.png",
        gallery: ["/images/products/epdm-gasket-for-upvc-windows-doors.png","/images/products/epdm-gasket-for-upvc-windows-doors.jpg"],
      },
      {
        name: "EPDM Rubber Extrusions",
        image: "/images/products/epdm-rubber-extrusions.jpg",
        gallery: ["/images/products/epdm-rubber-extrusions.jpg","/images/products/epdm-rubber-extrusions-2.jpg","/images/products/epdm-rubber-extrusions.png","/images/products/epdm-rubber-extrusions-3.jpg"],
      },
    ],
  },
  {
    id: "automotive-rubber-profiles",
    category: "Automotive Rubber Profiles",
    count: 6,
    image: "/images/cat-automotive-profiles.jpg",
    items: [
      {
        name: "Bus Body Door Profiles",
        image: "/images/products/bus-body-door-profiles.jpg",
        gallery: ["/images/products/bus-body-door-profiles.jpg","/images/products/bus-body-door-profiles.png"],
      },
      {
        name: "Bus Body Profiles",
        image: "/images/products/bus-body-profiles.jpg",
        gallery: ["/images/products/bus-body-profiles.jpg","/images/products/bus-body-profiles-2.jpg","/images/products/bus-body-profiles-3.jpg","/images/products/bus-body-profiles-4.jpg"],
      },
      {
        name: "Automotive Rubber Profiles",
        image: "/images/products/automotive-rubber-profiles.jpg",
        gallery: ["/images/products/automotive-rubber-profiles.jpg","/images/products/bus-body-building-profiles.jpg","/images/products/automotive-rubber-profiles-2.jpg","/images/products/automotive-rubber-profiles-3.jpg"],
      },
      {
        name: "Window Rubber Profile",
        image: "/images/products/window-rubber-profile.jpg",
        gallery: ["/images/products/window-rubber-profile.jpg","/images/products/railway-window-profiles.jpg","/images/products/window-rubber-profile.png","/images/products/window-rubber-profile-2.jpg"],
      },
      {
        name: "EPDM Railway Rubber Gaskets",
        image: "/images/products/epdm-railway-rubber-gaskets.jpg",
        gallery: ["/images/products/epdm-railway-rubber-gaskets.jpg","/images/products/epdm-railway-rubber-gaskets-2.jpg"],
      },
      {
        name: "Extruded Rubber Profiles",
        image: "/images/products/rubber-profile.jpg",
        gallery: ["/images/products/rubber-profile.jpg","/images/products/bus-body-wheel-profiles.jpg","/images/products/rubber-profile-2.jpg"],
      },
    ],
  },
  {
    id: "rubber-profiles",
    category: "Rubber Profiles",
    count: 3,
    image: "/images/cat-rubber-profiles.jpg",
    items: [
      {
        name: "EPDM Rubber Profiles",
        image: "/images/products/epdm-rubber-profiles.jpg",
        gallery: ["/images/products/epdm-rubber-profiles.jpg","/images/products/epdm-rubber-profiles-2.jpg","/images/products/epdm-rubber-profiles-3.jpg","/images/products/epdm-rubber-profiles-4.jpg"],
      },
      {
        name: "Windshield Rubber Profiles",
        image: "/images/products/wind-shield-rubber-profiles.jpg",
        gallery: ["/images/products/wind-shield-rubber-profiles.jpg","/images/products/rubber-cords-2.jpg","/images/products/flocked-glass-run-channel.jpg","/images/products/rubber-glazing.jpg"],
      },
      {
        name: "Solid Rubber Profiles",
        image: "/images/products/flocked-glass-run-channel.jpg",
        gallery: ["/images/products/flocked-glass-run-channel.jpg","/images/products/rubber-glazing.jpg"],
      },
    ],
  },
  {
    id: "architectural-gaskets",
    category: "Architectural Gaskets",
    count: 2,
    image: "/images/cat-architectural-gaskets.jpg",
    items: [
      {
        name: "EPDM Rubber Gasket",
        image: "/images/products/epdm-gaskets.jpg",
        gallery: ["/images/products/epdm-gaskets.jpg","/images/products/decoupling-rubber-for-train-railways.jpg","/images/products/container-rubber-seal.jpg"],
      },
      {
        name: "EPDM Gasket For Curtain Wall",
        image: "/images/products/curtain-wall-gaskets.jpg",
        gallery: ["/images/products/curtain-wall-gaskets.jpg","/images/products/curtain-wall-gaskets-2.jpg","/images/products/curtain-wall-gaskets-3.jpg"],
      },
    ],
  },
  {
    id: "rubber-beadings",
    category: "Rubber Beadings",
    count: 2,
    image: "/images/cat-rubber-beadings.jpg",
    items: [
      {
        name: "Natural Rubber Beadings",
        image: "/images/products/natural-rubber-beadings.jpg",
        gallery: ["/images/products/natural-rubber-beadings.jpg","/images/products/natural-rubber-beadings-2.jpg","/images/products/natural-rubber-beadings-3.jpg"],
      },
      {
        name: "Glass Rubber Beadings",
        image: "/images/products/glass-rubber-beadings-2.jpg",
        gallery: ["/images/products/glass-rubber-beadings-2.jpg","/images/products/glass-rubber-beadings-3.jpg","/images/products/glass-rubber-beadings-4.jpg","/images/products/glass-rubber-beading.jpg"],
      },
    ],
  },
  {
    id: "window-profiles-railway",
    category: "Window Profiles for Railway Industry",
    count: 1,
    image: "/images/cat-railway-window-profiles.jpg",
    items: [
      {
        name: "EPDM Window Profiles For Railway Industry",
        image: "/images/products/epdm-window-profiles-for-railway-industry.png",
        gallery: ["/images/products/epdm-window-profiles-for-railway-industry.png","/images/products/epdm-window-profiles-for-railway-industry.jpg","/images/products/epdm-window-profiles-for-railway-industry.jpeg"],
      },
    ],
  },
  {
    id: "epdm-strips",
    category: "EPDM Strips",
    count: 1,
    image: "/images/cat-epdm-strips.jpg",
    items: [
      {
        name: "EPDM Rubber Strip",
        image: "/images/products/epdm-strips.jpg",
        gallery: ["/images/products/epdm-strips.jpg","/images/products/epdm-door-window-strips.jpg","/images/products/epdm-strips-2.jpg"],
      },
    ],
  },
];

export const whyUs = {
  eyebrow: "Why Us",
  heading: "Ethical dealings, consistent quality.",
  body: "We have been a company following ethical business norms and transparent dealings, throughout our modest journey.",
  points: [
    "Qualitative range of offerings",
    "Stringent working procedure",
    "Modern infrastructure",
    "Competent professionals",
    "Trouble-free business dealings",
    "Long-term relationships",
  ],
} as const;

export const contact = {
  eyebrow: "Contact Us",
  heading: "Send us your requirement.",
  person: "S. Senthil Dilip",
  role: "Director",
  address:
    "SP 108, Sidco Industrial Estate, Ambattur, Chennai - 600058, Tamil Nadu, India",
  directionsUrl: "https://maps.google.com?q=13.08971000,80.21177000",
  directionsLabel: "Get Directions",
  callLabel: "Call Us",
  successMessage: "Thank you. Your Enquiry has been sent successfully.",
  titles: ["Mr.", "Ms.", "Mrs.", "Dr."],
} as const;

export const footer = {
  copyright: "© Micron Elastomers Pvt., Ltd. All Rights Reserved",
  links: [
    { label: "Know Us", href: "#about" },
    { label: "Our Product Range", href: "#products" },
    { label: "Contact Us", href: "#contact" },
  ] satisfies NavLink[],
} as const;

/** Every product photograph published on micronelastomers.com. */
export const galleryImages: GalleryImage[] = [
  { src: "/images/products/rubber-extrusions.jpg", name: "Rubber Extrusion Profile" },
  { src: "/images/products/rubber-extrusion-profile.jpg", name: "Rubber Extrusion Profile" },
  { src: "/images/products/rubber-extrusion-profile-2.jpg", name: "Rubber Extrusion Profile" },
  { src: "/images/products/glazing-rubber.jpeg", name: "Glazing Rubber Beading" },
  { src: "/images/products/railway-glazing-rubber.jpg", name: "Glazing Rubber Beading" },
  { src: "/images/products/glazing-rubber.jpg", name: "Glazing Rubber Beading" },
  { src: "/images/products/glazing-rubber-2.jpg", name: "Glazing Rubber Beading" },
  { src: "/images/products/decoupling-rubber.jpg", name: "Decoupling Rubber for Train Railways" },
  { src: "/images/products/decoupling-rubber-for-train-railways.jpeg", name: "Decoupling Rubber for Train Railways" },
  { src: "/images/products/rubber-cords.jpg", name: "EPDM Rubber Cord" },
  { src: "/images/products/rubber-glazing.jpg", name: "EPDM Rubber Cord" },
  { src: "/images/products/flocked-glass-run-channel.jpg", name: "EPDM Rubber Cord" },
  { src: "/images/products/rubber-corner-moulding.jpg", name: "Rubber Corner Moulding" },
  { src: "/images/products/rubber-corner-moulding-2.jpg", name: "Rubber Corner Moulding" },
  { src: "/images/products/glass-rubber-beadings.jpg", name: "Rubber Corner Moulding" },
  { src: "/images/products/nylon-flocked-channels.jpg", name: "Nylon Flocked Channels" },
  { src: "/images/products/nylon-flocked-channels-2.jpg", name: "Nylon Flocked Channels" },
  { src: "/images/products/nylon-flocked-channels.jpeg", name: "Nylon Flocked Channels" },
  { src: "/images/products/flocked-glass-run-channel-2.jpg", name: "Flocked Glass Run Channel" },
  { src: "/images/products/flocked-glass-run-channel-3.jpg", name: "Flocked Glass Run Channel" },
  { src: "/images/products/flocked-glass-run-channel.png", name: "Flocked Glass Run Channel" },
  { src: "/images/products/rubber-glazing.jpeg", name: "Rubber Glazing Profiles" },
  { src: "/images/products/structural-rubber-glazing.jpg", name: "Rubber Glazing Profiles" },
  { src: "/images/products/rubber-glazing-2.jpg", name: "Rubber Glazing Profiles" },
  { src: "/images/products/epdm-rubber-for-aluminium-windows.jpg", name: "EPDM Rubber For Aluminium Windows" },
  { src: "/images/products/epdm-rubber-for-upvc-windows-doors.jpg", name: "EPDM Rubber For Aluminium Windows" },
  { src: "/images/products/epdm-rubber-for-aluminium-windows-2.jpg", name: "EPDM Rubber For Aluminium Windows" },
  { src: "/images/products/epdm-rubber-for-aluminium-windows-3.jpg", name: "EPDM Rubber For Aluminium Windows" },
  { src: "/images/products/epdm-rubber-for-solar-panel.jpg", name: "EPDM Rubber for Solar Panel" },
  { src: "/images/products/solar-panel-epdm-rubber.jpg", name: "EPDM Rubber for Solar Panel" },
  { src: "/images/products/epdm-rubber-for-solar-panel-2.jpg", name: "EPDM Rubber for Solar Panel" },
  { src: "/images/products/epdm-rubber-for-solar-panel-3.jpg", name: "EPDM Rubber for Solar Panel" },
  { src: "/images/products/epdm-rubber-tube.jpg", name: "EPDM Rubber Tube" },
  { src: "/images/products/epdm-rubber-tube.jpeg", name: "EPDM Rubber Tube" },
  { src: "/images/products/epdm-rubber-tube-2.jpg", name: "EPDM Rubber Tube" },
  { src: "/images/products/microwave-cured-epdm-rubbers-for-upvc-windows.jpg", name: "Microwave Cured EPDM Rubbers for UPVC Windows" },
  { src: "/images/products/microwave-cured-epdm-rubber.jpg", name: "Microwave Cured EPDM Rubbers for UPVC Windows" },
  { src: "/images/products/microwave-cured-epdm-rubbers-for-upvc-windows-2.jpg", name: "Microwave Cured EPDM Rubbers for UPVC Windows" },
  { src: "/images/products/microwave-cured-epdm-rubbers-for-upvc-windows-3.jpg", name: "Microwave Cured EPDM Rubbers for UPVC Windows" },
  { src: "/images/products/epdm-spline-rubber.jpg", name: "EPDM Spline Rubber" },
  { src: "/images/products/epdm-spline-rubber-2.jpg", name: "EPDM Spline Rubber" },
  { src: "/images/products/epdm-spline-rubber-3.jpg", name: "EPDM Spline Rubber" },
  { src: "/images/products/epdm-gasket-for-upvc-windows-doors.png", name: "EPDM Gasket For UPVC Windows & Doors" },
  { src: "/images/products/epdm-gasket-for-upvc-windows-doors.jpg", name: "EPDM Gasket For UPVC Windows & Doors" },
  { src: "/images/products/epdm-rubber-extrusions.jpg", name: "EPDM Rubber Extrusions" },
  { src: "/images/products/epdm-rubber-extrusions-2.jpg", name: "EPDM Rubber Extrusions" },
  { src: "/images/products/epdm-rubber-extrusions.png", name: "EPDM Rubber Extrusions" },
  { src: "/images/products/epdm-rubber-extrusions-3.jpg", name: "EPDM Rubber Extrusions" },
  { src: "/images/products/bus-body-door-profiles.jpg", name: "Bus Body Door Profiles" },
  { src: "/images/products/bus-body-door-profiles.png", name: "Bus Body Door Profiles" },
  { src: "/images/products/bus-body-profiles.jpg", name: "Bus Body Profiles" },
  { src: "/images/products/bus-body-profiles-2.jpg", name: "Bus Body Profiles" },
  { src: "/images/products/bus-body-profiles-3.jpg", name: "Bus Body Profiles" },
  { src: "/images/products/bus-body-profiles-4.jpg", name: "Bus Body Profiles" },
  { src: "/images/products/automotive-rubber-profiles.jpg", name: "Automotive Rubber Profiles" },
  { src: "/images/products/bus-body-building-profiles.jpg", name: "Automotive Rubber Profiles" },
  { src: "/images/products/automotive-rubber-profiles-2.jpg", name: "Automotive Rubber Profiles" },
  { src: "/images/products/automotive-rubber-profiles-3.jpg", name: "Automotive Rubber Profiles" },
  { src: "/images/products/window-rubber-profile.jpg", name: "Window Rubber Profile" },
  { src: "/images/products/railway-window-profiles.jpg", name: "Window Rubber Profile" },
  { src: "/images/products/window-rubber-profile.png", name: "Window Rubber Profile" },
  { src: "/images/products/window-rubber-profile-2.jpg", name: "Window Rubber Profile" },
  { src: "/images/products/epdm-railway-rubber-gaskets.jpg", name: "EPDM Railway Rubber Gaskets" },
  { src: "/images/products/epdm-railway-rubber-gaskets-2.jpg", name: "EPDM Railway Rubber Gaskets" },
  { src: "/images/products/rubber-profile.jpg", name: "Extruded Rubber Profiles" },
  { src: "/images/products/bus-body-wheel-profiles.jpg", name: "Extruded Rubber Profiles" },
  { src: "/images/products/rubber-profile-2.jpg", name: "Extruded Rubber Profiles" },
  { src: "/images/products/epdm-rubber-profiles.jpg", name: "EPDM Rubber Profiles" },
  { src: "/images/products/epdm-rubber-profiles-2.jpg", name: "EPDM Rubber Profiles" },
  { src: "/images/products/epdm-rubber-profiles-3.jpg", name: "EPDM Rubber Profiles" },
  { src: "/images/products/epdm-rubber-profiles-4.jpg", name: "EPDM Rubber Profiles" },
  { src: "/images/products/wind-shield-rubber-profiles.jpg", name: "Windshield Rubber Profiles" },
  { src: "/images/products/rubber-cords-2.jpg", name: "Windshield Rubber Profiles" },
  { src: "/images/products/epdm-gaskets.jpg", name: "EPDM Rubber Gasket" },
  { src: "/images/products/decoupling-rubber-for-train-railways.jpg", name: "EPDM Rubber Gasket" },
  { src: "/images/products/container-rubber-seal.jpg", name: "EPDM Rubber Gasket" },
  { src: "/images/products/curtain-wall-gaskets.jpg", name: "EPDM Gasket For Curtain Wall" },
  { src: "/images/products/curtain-wall-gaskets-2.jpg", name: "EPDM Gasket For Curtain Wall" },
  { src: "/images/products/curtain-wall-gaskets-3.jpg", name: "EPDM Gasket For Curtain Wall" },
  { src: "/images/products/natural-rubber-beadings.jpg", name: "Natural Rubber Beadings" },
  { src: "/images/products/natural-rubber-beadings-2.jpg", name: "Natural Rubber Beadings" },
  { src: "/images/products/natural-rubber-beadings-3.jpg", name: "Natural Rubber Beadings" },
  { src: "/images/products/glass-rubber-beadings-2.jpg", name: "Glass Rubber Beadings" },
  { src: "/images/products/glass-rubber-beadings-3.jpg", name: "Glass Rubber Beadings" },
  { src: "/images/products/glass-rubber-beadings-4.jpg", name: "Glass Rubber Beadings" },
  { src: "/images/products/glass-rubber-beading.jpg", name: "Glass Rubber Beadings" },
  { src: "/images/products/epdm-window-profiles-for-railway-industry.png", name: "EPDM Window Profiles For Railway Industry" },
  { src: "/images/products/epdm-window-profiles-for-railway-industry.jpg", name: "EPDM Window Profiles For Railway Industry" },
  { src: "/images/products/epdm-window-profiles-for-railway-industry.jpeg", name: "EPDM Window Profiles For Railway Industry" },
  { src: "/images/products/epdm-strips.jpg", name: "EPDM Rubber Strip" },
  { src: "/images/products/epdm-door-window-strips.jpg", name: "EPDM Rubber Strip" },
  { src: "/images/products/epdm-strips-2.jpg", name: "EPDM Rubber Strip" },
  { src: "/images/products/container-rubber-seal-2.jpg", name: "Container Rubber Seal" },
  { src: "/images/products/container-rubber.jpg", name: "Container Rubber Seal" },
  { src: "/images/products/container-rubber-seal-3.jpg", name: "Container Rubber Seal" },
  { src: "/images/products/glass-rubber-beadings-for-building-construction.jpg", name: "Glass Rubber Beadings for Building Construction" },
  { src: "/images/products/rubber-profiles-for-automobile-industry.jpg", name: "Rubber Profiles for Automobile Industry" },
  { src: "/images/products/rubber-profiles-for-automobile-industry-2.jpg", name: "Rubber Profiles for Automobile Industry" },
  { src: "/images/products/rubber-profiles-for-automobile-industry.png", name: "Rubber Profiles for Automobile Industry" },
  { src: "/images/products/rubber-profiles-for-automobile-industry-3.jpg", name: "Rubber Profiles for Automobile Industry" },
];
