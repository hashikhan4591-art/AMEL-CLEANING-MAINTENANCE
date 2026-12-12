export type Page = "home" | "about" | "services" | "contact";

export const IMAGES = {
  hero: "https://images.pexels.com/photos/36286291/pexels-photo-36286291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  heroAlt: "https://images.pexels.com/photos/7750095/pexels-photo-7750095.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  introMain: "https://images.pexels.com/photos/5511098/pexels-photo-5511098.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  introSmall: "https://images.pexels.com/photos/6195118/pexels-photo-6195118.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  office: "https://images.pexels.com/photos/6794970/pexels-photo-6794970.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  hallway: "https://images.pexels.com/photos/36303748/pexels-photo-36303748.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  lobby: "https://images.pexels.com/photos/6758532/pexels-photo-6758532.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  porter: "https://images.pexels.com/photos/6197109/pexels-photo-6197109.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  window: "https://images.pexels.com/photos/34023076/pexels-photo-34023076.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  kitchen: "https://images.pexels.com/photos/6197121/pexels-photo-6197121.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  lobby2: "https://images.pexels.com/photos/7750093/pexels-photo-7750093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  reception: "https://images.pexels.com/photos/5511103/pexels-photo-5511103.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  conference: "https://images.pexels.com/photos/9300765/pexels-photo-9300765.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  corridor: "https://images.pexels.com/photos/7511755/pexels-photo-7511755.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  meeting: "https://images.pexels.com/photos/5511124/pexels-photo-5511124.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  workspace: "https://images.pexels.com/photos/8297855/pexels-photo-8297855.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  building: "https://images.pexels.com/photos/13219418/pexels-photo-13219418.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  skyscraper: "https://images.pexels.com/photos/16566147/pexels-photo-16566147.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  glassCity: "https://images.pexels.com/photos/12836765/pexels-photo-12836765.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  team: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  businessman: "https://images.pexels.com/photos/30692588/pexels-photo-30692588.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  conference2: "https://images.pexels.com/photos/6949382/pexels-photo-6949382.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  entrance: "https://images.pexels.com/photos/17651101/pexels-photo-17651101.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  vacuum: "https://images.pexels.com/photos/6195275/pexels-photo-6195275.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

export interface Service {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  image: string;
  alt: string;
  includes: string[];
  frequency: string;
  confirmed: boolean;
}

export const SERVICES: Service[] = [
  {
    id: "commercial-cleaning",
    number: "01",
    title: "Commercial Office Cleaning",
    short: "Daily, nightly & scheduled cleaning for professional workplaces.",
    description:
      "A spotless office is a productive office. Our trained teams deliver consistent, detail-driven cleaning across workstations, meeting rooms, kitchens and shared spaces — so your team walks into a workplace that feels as professional as your business.",
    image: IMAGES.office,
    alt: "Modern open-plan office with clean desks and workstations",
    includes: ["Workstations, desks & meeting rooms", "Kitchens, break rooms & common areas", "Dusting, vacuuming & mopping", "Waste removal & recycling", "Glass, mirrors & touch-point sanitising"],
    frequency: "Daily · Nightly · Weekly",
    confirmed: true,
  },
  {
    id: "facility-maintenance",
    number: "02",
    title: "Facility Maintenance",
    short: "Reliable upkeep that keeps your building operating smoothly.",
    description:
      "Beyond cleaning, we help you maintain the fabric of your facility. From corridor and entrance care to routine checks and minor upkeep coordination, we keep your building presentable, safe and ready for business every day.",
    image: IMAGES.hallway,
    alt: "Bright commercial hallway with cleaning cart and supplies",
    includes: ["Entrances, corridors & stairwells", "Routine facility checks & reporting", "Minor upkeep coordination", "Supply restocking support", "Seasonal & periodic maintenance"],
    frequency: "Scheduled · On-call support",
    confirmed: true,
  },
  {
    id: "floor-care",
    number: "03",
    title: "Floor Care & Surface Maintenance",
    short: "Specialist care for carpet, hard floors and high-traffic areas.",
    description:
      "Floors take the brunt of daily traffic — and they shape first impressions. We provide tailored floor care programmes that protect surfaces, restore shine and extend the life of your flooring investment.",
    image: IMAGES.lobby,
    alt: "Elegant lobby with polished floors and modern seating",
    includes: ["Carpet cleaning & spot treatment", "Hard floor cleaning & polishing", "High-traffic zone care", "Entrance mat & lobby detailing", "Surface protection programmes"],
    frequency: "Scheduled programmes",
    confirmed: true,
  },
  {
    id: "day-porter",
    number: "04",
    title: "Day Porter & On-Site Support",
    short: "Dedicated on-site presence for busy, high-traffic facilities.",
    description:
      "For buildings that never slow down, a dedicated porter keeps everything in order throughout the day — handling spills, restocking, tidying and the small tasks that make a big difference to how your facility feels.",
    image: IMAGES.porter,
    alt: "Professional cleaner performing on-site maintenance",
    includes: ["Lobby & restroom spot checks", "Spill response & tidying", "Supply & consumable restocking", "Event & meeting room resets", "Daily facility walk-throughs"],
    frequency: "Full-day · Part-day cover",
    confirmed: true,
  },
];

export const PLACEHOLDER_SERVICES: Service[] = [
  {
    id: "window-glass",
    number: "05",
    title: "Window & Glass Care",
    short: "Exterior and interior glass cleaning for a clear, bright building.",
    description: "Service scope, frequency and pricing to be confirmed with Amel Cleaning Maintenance Inc.",
    image: IMAGES.window,
    alt: "Window cleaner washing glass",
    includes: [],
    frequency: "To be confirmed",
    confirmed: false,
  },
  {
    id: "restroom-hygiene",
    number: "06",
    title: "Restroom & Hygiene Services",
    short: "Thorough restroom cleaning and hygiene maintenance programmes.",
    description: "Service scope, frequency and pricing to be confirmed with Amel Cleaning Maintenance Inc.",
    image: IMAGES.kitchen,
    alt: "Cleaning professionals at work",
    includes: [],
    frequency: "To be confirmed",
    confirmed: false,
  },
];

export const GALLERY = [
  { src: IMAGES.lobby2, alt: "Spacious office lobby with leather seating", label: "Corporate Lobby", tall: true },
  { src: IMAGES.conference, alt: "Sleek modern conference room", label: "Boardroom", tall: false },
  { src: IMAGES.reception, alt: "Minimalist reception area", label: "Reception", tall: false },
  { src: IMAGES.corridor, alt: "Office corridor with glass conference doors", label: "Common Areas", tall: true },
  { src: IMAGES.meeting, alt: "Conference room with glass walls", label: "Meeting Spaces", tall: false },
  { src: IMAGES.workspace, alt: "Modern office with large windows and plants", label: "Open Workspace", tall: false },
];

export const NAV_LINKS: { label: string; page: Page }[] = [
  { label: "Home", page: "home" },
  { label: "About Us", page: "about" },
  { label: "Services", page: "services" },
  { label: "Contact Us", page: "contact" },
];
