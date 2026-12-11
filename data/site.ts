import { socialLinks } from "./social-links";

export const site = {
  name: "Muhamad Irfan Afriyansyah",
  shortName: "Irfan Afriyansyah",
  description: "Muhamad Irfan Afriyansyah is an AI Engineer in Tangerang working across retrieval, voice agents, machine learning, credit-risk scoring, and applied AI systems. Explore selected projects, technical thinking, and public repositories.",
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    availability: "Available for AI engineering roles",
    title: "AI Engineer.",
    titleLine: "Applied machine learning.",
    titleAccent: "Reliable AI systems.",
    intro: "I build retrieval, voice, and machine-learning systems whose sources, limits, and failure paths stay inspectable.",
    focus: "Retrieval / voice agents / evaluation",
  },
  currentFocus: {
    title: "Current focus.",
    body: "I am deepening my work in retrieval and voice: finding the right context, explaining its source, and recognizing when a system does not have enough evidence to answer without a person.",
  },
  contact: {
    title: "Open to AI engineering, LLM engineering, and GenAI engineering roles.",
    body: "Email is the most direct route. GitHub and LinkedIn show the repositories, decisions, and limitations behind the work on this page.",
  },
  links: socialLinks,
};
