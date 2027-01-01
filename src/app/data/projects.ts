import type { StaticImageData } from "next/image";

import OctetImage from "../../../public/images/octet-journal.webp";
import WorklabImage from "../../../public/images/worklab.png";
import TalkToAgentImage from "../../../public/images/talktoagent.webp";
import NineeImage from "../../../public/images/ninee.jpg";

export type Project = {
  slug: string;
  name: string;
  title: string;
  category: string;
  // Short line shown on the home page section.
  tech: string;
  about: string;
  whatIDid: string[];
  usefulness: string;
  stack: string[];
  href: string;
  image: StaticImageData;
};

export const projects: Project[] = [
  {
    slug: "octet",
    name: "OCTET",
    title: "Design studio website & journal",
    category: "Web · SEO",
    tech: "Gatsby, GraphQl, ReactJs, SEO",
    about:
      "The public website of Octet Design Studio, a UI/UX design agency, including its design journal: a content-heavy section of articles and case studies.",
    whatIDid: [
      "Built pages and reusable components with Gatsby and React.",
      "Pulled content into pages through GraphQL queries.",
      "Handled on-page SEO: meta tags, structured data and clean URLs.",
      "Optimised images and page weight for fast loads.",
    ],
    usefulness:
      "Gives the studio a fast, search-friendly home for its work and writing, so new clients can find its articles and services through search.",
    stack: ["Gatsby", "React.js", "GraphQL", "SEO"],
    href: "https://octet.design/",
    image: OctetImage,
  },
  {
    slug: "worklab",
    name: "WORKLAB",
    title: "Animated brand website",
    category: "Web · Motion",
    tech: "NextJs, Frontend, Animations",
    about:
      "A marketing website for Worklab (UAE) that presents the brand and its offering through a polished, motion-rich experience.",
    whatIDid: [
      "Built the site in Next.js with pixel-perfect, responsive layouts from the designs.",
      "Implemented scroll and entrance animations across the pages.",
      "Tuned the animations to stay smooth on mobile and lower-end devices.",
    ],
    usefulness:
      "Makes a memorable first impression for visitors while staying fast and easy to use on every screen size.",
    stack: ["Next.js", "React.js", "SCSS", "Animations"],
    href: "https://worklab.vercel.app/",
    image: WorklabImage,
  },
  {
    slug: "talk-to-agent",
    name: "TTA",
    title: "Talk To Agent: AI website chatbot",
    category: "Web · AI",
    tech: "Console, Chatbot, AI, NextJs",
    about:
      "An AI chatbot platform that lets businesses train a chatbot on their own website content and deploy it on their site.",
    whatIDid: [
      "Built a lightweight chatbot widget that embeds into any website with a single JavaScript file.",
      "Designed a scalable frontend architecture for the console and integrated the backend APIs.",
      "Implemented thorough error handling together with the backend team.",
      "Improved performance and deployment workflows for a reliable, production-ready client experience.",
    ],
    usefulness:
      "Businesses get a support assistant trained on their own content without writing code: one script tag and it is live on their site.",
    stack: ["Next.js", "React.js", "JavaScript", "REST APIs", "AI"],
    href: "https://talktoagent.com/",
    image: TalkToAgentImage,
  },
  {
    slug: "ninee",
    name: "NINEE",
    title: "AI fashion app for iOS, Android & web",
    category: "Mobile · Web · AI",
    tech: "App Development, NextJs, Android, IOS, Chatbot",
    about:
      "An AI-powered fashion platform for discovering outfits, comparing prices, creating collections and shopping with an AI assistant.",
    whatIDid: [
      "Built the complete cross-platform React Native app for iOS and Android.",
      "Developed AI chat, dynamic search, price comparison, similar-product recommendations and collections.",
      "Launched the app on the Apple App Store and Google Play Store.",
      "Contributed to the web platform with blogs, collections and theme features.",
    ],
    usefulness:
      "Shoppers find outfits, compare prices across stores and get styling help from AI in one app, on whichever device they use.",
    stack: ["React Native", "Next.js", "iOS", "Android", "REST APIs", "AI Chat"],
    href: "https://www.ninee.ai/download",
    image: NineeImage,
  },
];
