import { mediaExists } from "./media";

export type Project = {
  slug: string;
  name: string;
  cardText: string;
  pageText: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  recording?: string;
  phoneFrame?: boolean;
  liveUrl?: string;
  hasProjectPage: boolean;
  contact?: {
    clientName: string;
    lines: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "vital-based-homecare",
    name: "Vital Based Homecare",
    cardText: "A clear, calm website for a home healthcare provider.",
    pageText:
      "A clear, calm website for a home healthcare provider. Families can see the services, read common questions, and call or WhatsApp the team.",
    image: "vital-based.png",
    imageAlt: "Top of the Vital Based Homecare website",
    imageWidth: 1900,
    imageHeight: 4468,
    liveUrl: "https://vital-based.vercel.app",
    hasProjectPage: false,
    contact: {
      clientName: "Vital Based Homecare",
      lines: ["0712 780 902", "0702 613 253", "vital2HBC@gmail.com"],
    },
  },
  {
    slug: "pedigree-leather",
    name: "Pedigree Leather",
    cardText: "An online store for a leather shop at Rosslyn Luxury Mall.",
    pageText:
      "An online store for a leather shop at Rosslyn Luxury Mall. Customers browse bags, shoes and belts, choose a colour and order online.",
    image: "pedigree-leather.png",
    imageAlt: "Top of the Pedigree Leather online store",
    imageWidth: 1900,
    imageHeight: 3040,
    liveUrl: "https://www.pedigreeleather.co.ke",
    hasProjectPage: false,
    contact: {
      clientName: "Pedigree Leather",
      lines: [
        "+254 791 004 004",
        "hello@pedigreeleather.co.ke",
        "Shop RLM 48, Annex 2, Rosslyn Luxury Mall",
      ],
    },
  },
  {
    slug: "pedigree-pos",
    name: "Pedigree POS",
    cardText: "The till behind the shop.",
    pageText:
      "The till behind the shop. Staff search or scan products, see stock, make sales and quotes, and prepare website orders in one place.",
    image: "pedigree-pos.png",
    imageAlt: "Top of the Pedigree POS system",
    imageWidth: 1900,
    imageHeight: 4685,
    recording: "pedigree-pos.mp4",
    hasProjectPage: true,
    contact: {
      clientName: "Pedigree Leather",
      lines: [
        "+254 791 004 004",
        "hello@pedigreeleather.co.ke",
        "Shop RLM 48, Annex 2, Rosslyn Luxury Mall",
      ],
    },
  },
  {
    slug: "tujijue",
    name: "Tujijue",
    cardText: "A voter education app for Kenyans, still in progress.",
    pageText:
      "A voter education app for Kenyans. I'm building it on my own, and it is still in progress.",
    image: "tujijue.png",
    imageAlt: "Tujijue app screen",
    imageWidth: 390,
    imageHeight: 844,
    recording: "tujijue.mp4",
    phoneFrame: true,
    hasProjectPage: true,
  },
  {
    slug: "transfer",
    name: "Transfer",
    cardText: "Sends files both ways between a Linux laptop and an Android phone.",
    pageText:
      "A laptop and phone app that sends files both ways between a Linux computer and an Android phone, over Wi-Fi or a hotspot.",
    image: "transfer.png",
    imageAlt: "Transfer app while connected",
    imageWidth: 1280,
    imageHeight: 800,
    recording: "transfer.mp4",
    hasProjectPage: true,
  },
];

export type Contribution = {
  name: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  url: string;
};

export const contributions: Contribution[] = [
  {
    name: "Norah-Keushi Guest House",
    image: "guest-house.png",
    imageAlt: "Norah-Keushi Guest House website",
    imageWidth: 1190,
    imageHeight: 583,
    url: "https://guesthouse.5thgenerationoutsourcing.com",
  },
  {
    name: "Blue Water Laundromat & Drycleaners",
    image: "laundromat.png",
    imageAlt: "Blue Water Laundromat & Drycleaners website",
    imageWidth: 1706,
    imageHeight: 1066,
    url: "https://laundromat.5thgenerationoutsourcing.com",
  },
  {
    name: "NK Homecare",
    image: "nk-homecare.png",
    imageAlt: "NK Homecare website",
    imageWidth: 1574,
    imageHeight: 754,
    url: "https://homecare.5thgenerationoutsourcing.com",
  },
  {
    name: "KPCC Campaign Manager",
    image: "kpcc.png",
    imageAlt: "KPCC Campaign Manager website",
    imageWidth: 1633,
    imageHeight: 900,
    url: "https://campaign-manager.5thgenerationoutsourcing.com",
  },
];

export const skills = [
  "Web development",
  "Mobile apps with JavaScript",
  "SEO and GEO",
  "Video editing",
  "Graphic design",
  "Microsoft Office",
];

export const aboutText =
  "I'm Joseph, a web and mobile developer in Nairobi. I build online stores, point of sale systems and business websites. I use SEO and GEO to help businesses rank on Google and show up in AI search. I'm currently upskilling in AI orchestration and integration.";

export const contact = {
  phoneDisplay: "0768 688 854",
  email: "josephkaruga183@gmail.com",
  whatsapp: "https://wa.me/254768688854",
  telegram: "https://t.me/+254768688854",
};

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  for (let offset = 1; offset < projects.length; offset++) {
    const candidate = projects[(index + offset) % projects.length];
    if (candidate.hasProjectPage && mediaExists(candidate.image)) {
      return candidate;
    }
  }
  return undefined;
}
