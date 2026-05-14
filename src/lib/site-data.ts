import {
  ArrowUpRight,
  BadgeCheck,
  BookOpenText,
  Boxes,
  Brush,
  Clock3,
  Compass,
  Layers3,
  Mail,
  MessageCircle,
  PenTool,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Why Alpha", href: "#why-alpha" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Reach Me", href: "#contact" },
];

export const brandStats = [
  { value: "5+", label: "Years of print and digital craft" },
  { value: "60+", label: "Brand, flyer, and campaign assets" },
  { value: "4", label: "Core production tools mastered" },
];

export const valuePillars = [
  {
    icon: BadgeCheck,
    title: "Visuals that stop the scroll",
    copy: "Compositions built for attention, clarity, and conversion across social, print, and campaign touchpoints.",
  },
  {
    icon: ShieldCheck,
    title: "Production-ready precision",
    copy: "Artwork prepared with the discipline needed for print vendors, corporate approvals, and high-stakes launches.",
  },
  {
    icon: Clock3,
    title: "Reliable creative partnership",
    copy: "Fast communication, clear revisions, and a process that makes design feel controlled instead of chaotic.",
  },
];

export const projectGroups = [
  {
    title: "Brand Flyers",
    type: "Campaign Design",
    image: "/brand/projects-flyers.jpeg",
    accent: "Instant visual appetite",
    copy: "High-energy launch graphics, menus, real-estate promos, and offer-led designs shaped for fast decisions.",
    metrics: ["Food", "Print", "Promotions"],
  },
  {
    title: "Covers & Brochures",
    type: "Editorial Systems",
    image: "/brand/projects-brochures.jpeg",
    accent: "Premium tactile storytelling",
    copy: "Multi-page materials and book-cover systems with strong hierarchy, refined pacing, and presentation polish.",
    metrics: ["Brochures", "Books", "Reports"],
  },
  {
    title: "Social Identity",
    type: "Brand Presence",
    image: "/brand/why-alpha.jpeg",
    accent: "Recognizable at a glance",
    copy: "Reusable brand language for posts, business profiles, institutions, NGOs, and public-facing campaigns.",
    metrics: ["Social", "NGOs", "Business"],
  },
];

export const processSteps = [
  {
    icon: Compass,
    title: "Direction",
    copy: "Audience, message, mood, and delivery format are shaped before pixels move.",
  },
  {
    icon: Layers3,
    title: "Structure",
    copy: "Hierarchy, grid, contrast, and content rhythm create a design that reads instantly.",
  },
  {
    icon: PenTool,
    title: "Craft",
    copy: "Typography, imagery, color, and production details are refined with restraint.",
  },
  {
    icon: Boxes,
    title: "Delivery",
    copy: "Final assets are exported for the right platform, print process, and campaign context.",
  },
];

export const toolStack = [
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe InDesign",
  "CorelDRAW",
  "Pre-press setup",
  "Brand systems",
  "Social campaigns",
  "Print production",
];

export const testimonials = [
  {
    quote:
      "Alpha Designs brings the rare mix of speed, discipline, and visual taste that makes campaigns easier to launch.",
    person: "Campaign Lead",
    context: "Private business launch",
  },
  {
    quote:
      "The work feels professional immediately. Clear layouts, strong typography, and files that are ready for print.",
    person: "Print Partner",
    context: "Production collaboration",
  },
  {
    quote:
      "Every revision improved the message. The final materials felt sharp, confident, and aligned with our audience.",
    person: "Institution Client",
    context: "Public communication",
  },
];

export const contactLinks = [
  {
    icon: MessageCircle,
    label: "Instagram",
    value: "alpha_designs35",
    href: "https://www.instagram.com/alpha_designs35",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+254 757 274 242",
    href: "https://wa.me/254757274242",
  },
  {
    icon: Mail,
    label: "Email",
    value: "alekie.thuranira2@gmail.com",
    href: "mailto:alekie.thuranira2@gmail.com",
  },
  {
    icon: ArrowUpRight,
    label: "TikTok",
    value: "@alpha_designs035",
    href: "https://www.tiktok.com/@alpha_designs035",
  },
];

export const capabilities = [
  { icon: Brush, label: "Brand campaigns" },
  { icon: BookOpenText, label: "Editorial layouts" },
  { icon: Target, label: "Conversion graphics" },
  { icon: Sparkles, label: "Premium polish" },
];
