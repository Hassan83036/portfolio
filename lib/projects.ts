export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  url: string;
  category: string;
  image?: string;
  highlight?: boolean;
  products?: { name: string; url: string }[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "MEFTii — All-in-One Healthcare Platform",
    description:
      "An all-in-one platform solution provider offering specialized tools for workplace communication, healthcare (ePrescription, Credentialing), scheduling, and wellness assessment.",
    longDescription:
      "MEFTii (Maximizing Efficiency For Technological Innovation and Integration) is a full-featured SaaS platform for the healthcare industry. The platform includes MEFTii Communication for real-time collaboration, MEFTii ePrescription for electronic prescribing, MEFTii Scheduling for appointment management, and MEFTii Credentialing for practitioner verification. Built with Laravel and React, it streamlines clinical workflows and has demonstrated measurable improvements in efficiency.",
    tech: ["PHP", "Laravel", "React.js", "REST API", "MySQL", "Bootstrap"],
    url: "https://meftii.com/landing/",
    category: "Healthcare SaaS",
    image: "https://www.google.com/s2/favicons?domain=meftii.com&sz=128",
    highlight: true,
    products: [
      { name: "MEFTii Communication", url: "https://communication.meftii.com/" },
      { name: "MEFTii ePrescription", url: "https://meftii.com/ePrescription" },
      { name: "MEFTii Scheduling", url: "https://scheduling.meftii.com" },
      { name: "MEFTii Credentialing", url: "https://credentialing.meftii.com" },
      { name: "Wellness Assessment", url: "https://wellness-assessment.meftii.com/" },
    ],
  },
  {
    id: 2,
    title: "Travolyo — B2B Travel Platform",
    description:
      "A comprehensive B2B travel platform with real-time flights, 1.2M+ hotels, events, boat charters, apartments & home rentals, with Stripe and NGenius payment integration.",
    longDescription:
      "Travolyo is a modern travel booking application designed for travel agents. It features real-time flight search, 1.2M+ hotel and apartment bookings, events, tours, and boat charters. The platform manages room availability, handles secure payments via Stripe and NGenius, and integrates the Duffel API for live travel data. Built with React and Next.js, it offers a seamless experience for travel professionals.",
    tech: ["PHP", "Laravel", "React", "Next.js", "Duffel API", "Stripe", "NGenius", "MySQL"],
    url: "https://travolyo.com/",
    category: "Travel & Booking",
    image: "https://www.google.com/s2/favicons?domain=travolyo.com&sz=128",
    highlight: true,
  },
  {
    id: 3,
    title: "Nautic Secure — Secure Maritime Marketplace",
    description:
      "A professional Dutch maritime platform for secure boat transactions, offering HISWA contracts, escrow payments, and NBMS-certified broker guidance.",
    longDescription:
      "Nautic Secure is a Next.js-powered yacht marketplace built to professional maritime standards. The platform provides structured buyer journeys with HISWA-approved contracts, secure escrow payments via independent third-party accounts, and NBMS-certified broker support. Features include yacht listings with full specifications, harbor discovery, and secure transaction management.",
    tech: ["Next.js", "React.js", "Tailwind CSS", "REST API", "MySQL", "Secure Payments"],
    url: "https://www.nauticsecure.nl/nl",
    category: "Maritime Marketplace",
    image: "https://www.google.com/s2/favicons?domain=nauticsecure.nl&sz=128",
    highlight: true,
  },
  {
    id: 4,
    title: "Schepen-Kring — Yacht Brokerage Platform",
    description:
      "A leading Dutch yacht brokerage platform facilitating professional maritime transactions between boat buyers and sellers.",
    longDescription:
      "Schepen-Kring is a comprehensive yacht brokerage platform providing inventory management and transaction tools for maritime professionals. Built as a full-stack Laravel + Next.js application, it supports boat listings, buyer-seller communication, and professional contract handling.",
    tech: ["Next.js", "React", "Laravel", "Tailwind CSS", "MySQL", "Authentication"],
    url: "https://www.schepen-kring.nl/",
    category: "CRM / Dashboard",
    image: "https://www.google.com/s2/favicons?domain=schepen-kring.nl&sz=128",
  },
  {
    id: 5,
    title: "Ogylo Viz — AI Clinical Insight Platform",
    description:
      "An AI-powered clinical insight platform providing evidence-based answers to medical questions and patient scenarios.",
    longDescription:
      "Ogylo Viz is a modern AI-powered analytics platform designed for the medical industry. Founded by an MIT-certified physician, it delivers interactive dashboards and evidence-based clinical insights. Built with Next.js and Tailwind CSS, it integrates advanced AI models to assist healthcare professionals.",
    tech: ["Next.js", "Tailwind CSS", "Shadcn UI", "REST API", "MySQL", "AI Integration"],
    url: "https://ogyloviz.ai/",
    category: "AI / Analytics",
    image: "https://www.google.com/s2/favicons?domain=ogyloviz.ai&sz=128",
  },
  {
    id: 6,
    title: "Ogylo — AI Intelligent Automation",
    description:
      "A cutting-edge AI brand focused on intelligent automation, smart chatbots, and advanced diagnostic tools for modern enterprises.",
    longDescription:
      "Ogylo is an enterprise AI platform that combines natural language processing, smart chatbots, and workflow automation. The platform leverages advanced AI models to deliver automated reporting and predictive analytics across diverse industries.",
    tech: ["Next.js", "React", "Framer Motion", "AI API Integration", "MySQL", "REST API"],
    url: "https://ogylo.ai/",
    category: "AI / Enterprise",
    image: "https://www.google.com/s2/favicons?domain=ogylo.ai&sz=128",
  },
  {
    id: 7,
    title: "KosmoMoney — Complementary Currency Exchange",
    description:
      "A transversal complementary currency platform enabling businesses to exchange goods and services while maintaining liquidity.",
    longDescription:
      "KosmoMoney is a fintech platform operating as the complementary currency of the Kosmos Group. Businesses in the network exchange products and services using KMoney, reducing cash dependency. Features include account management, secure transfers, and credit line requests with zero transaction commissions.",
    tech: ["PHP", "Laravel", "MySQL", "REST API", "Fintech Integration"],
    url: "https://kosmomoney.com/",
    category: "Fintech",
    image: "https://www.google.com/s2/favicons?domain=kosmomoney.com&sz=128",
    highlight: true,
  },
  {
    id: 8,
    title: "NetContacts Nigeria — Social Media Marketing",
    description:
      "A social media growth and earning platform in Nigeria that helps brands and influencers boost their presence across Instagram, TikTok, Facebook, YouTube and more.",
    longDescription:
      "NetContacts is a social media engagement platform helping brands and influencers grow. It supports major platforms like Instagram, TikTok, and Facebook. Features include membership plans, job opportunities, and social media boosts. Built in Laravel with full payment integration for the Nigerian market.",
    tech: ["PHP", "Laravel", "MySQL", "Bootstrap", "Payment Integration", "REST API"],
    url: "http://netcontacts.com.ng/",
    category: "Social Media / Marketing",
    image: "https://www.google.com/s2/favicons?domain=netcontacts.com.ng&sz=128",
  },
  {
    id: 9,
    title: "Motors Liverpool — Used Car Dealership",
    description:
      "A professional used car dealership website for Motors Liverpool, featuring vehicle listings, part exchange services, and customer reviews.",
    longDescription:
      "A fully-featured automotive dealership platform built for a Liverpool-based used car dealer. Includes advanced vehicle search, individual car detail pages, part-exchange valuation forms, and customer reviews. Integrated with stock management systems for real-time inventory updates.",
    tech: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript", "Stock Management"],
    url: "https://1.cardealerswebsites.co.uk/",
    category: "Automotive",
    image: "https://www.google.com/s2/favicons?domain=1.cardealerswebsites.co.uk&sz=128",
  },
  {
    id: 10,
    title: "Leeds Cars — Used Car Dealership",
    description:
      "An affordable used car dealership platform for Leeds Cars, providing a searchable multi-brand inventory and customer testimonials.",
    longDescription:
      "The Leeds Cars platform is a robust automotive inventory system featuring a multi-brand stock list, part-exchange options, and customer reviews. Built with Laravel and Bootstrap, it provides a seamless experience for car buyers and an efficient management portal for the dealer.",
    tech: ["PHP", "Laravel", "MySQL", "Bootstrap", "Slick Slider", "CSS3"],
    url: "https://2.cardealerswebsites.co.uk/",
    category: "Automotive",
    image: "https://www.google.com/s2/favicons?domain=2.cardealerswebsites.co.uk&sz=128",
  },
  {
    id: 11,
    title: "Aureafides — E-commerce & Logistics",
    description:
      "A trusted UK e-commerce store with over 33,000 products, offering electronics, home essentials, professional tools, and comprehensive logistics solutions.",
    longDescription:
      "Aureafides is a robust UK-based e-commerce platform managing an inventory of over 33,000 items. The platform spans multiple categories including electronics, professional tools, and home lifestyle products. Beyond retail, it provides integrated logistics solutions, warehousing, and certified repair services. Built to handle high-volume inventory and secure transactions, it serves customers across the UK with a focus on reliability and quality.",
    tech: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "JavaScript", "E-commerce"],
    url: "https://aureafides.co.uk/",
    category: "E-commerce & Logistics",
    image: "https://aureafides.co.uk/storage/logos/store_logo_1772762130.png",
    highlight: true,
    products: [
      { name: "Electronics & Tech", url: "https://aureafides.co.uk/product-category/electronics-tech/" },
      { name: "Home & Living", url: "https://aureafides.co.uk/product-category/home-lifestyle/" },
      { name: "Professional Tools", url: "https://aureafides.co.uk/product-category/professional-tools/" },
      { name: "Logistics Solutions", url: "https://aureafides.co.uk/logistics/" },
      { name: "Repair & Maintenance", url: "https://aureafides.co.uk/repairs/" },
    ],
  },
];
