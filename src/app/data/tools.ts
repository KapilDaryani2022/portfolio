export type Tool = {
  slug: "khata" | "stock-average";
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  howItWorks: string[];
  forWho: string;
  // Leave empty to show "Coming soon".
  href?: string;
};

export const tools: Tool[] = [
  {
    slug: "khata",
    name: "Khata",
    category: "Money manager",
    tagline: "A simple ledger for your everyday money",
    description:
      "Khata (Hindi for ledger) keeps track of money coming in and going out, so you always know where your money went and who owes what.",
    features: [
      "Log income and expenses in a few taps.",
      "Track money lent to and borrowed from people.",
      "See your running balance at a glance.",
      "Group entries by category.",
    ],
    howItWorks: [
      "Add an entry: amount, in or out, and a note.",
      "Khata updates your balance instantly.",
      "Review entries by date, category or person.",
    ],
    forWho:
      "Anyone who wants a quick way to track daily spending, or a shopkeeper keeping tabs on customer credit (udhaar).",
    // Served by the separate Khata project (see next.config.mjs).
    href: process.env.KHATA_URL ? "/tools/khata" : undefined,
  },
  {
    slug: "stock-average",
    name: "Stock Average",
    category: "Investing calculator",
    tagline: "Know your real buy price",
    description:
      "Bought the same stock more than once at different prices? Stock Average works out your average buy price across every purchase, and shows how a new buy would change it.",
    features: [
      "Add as many buy lots as you need.",
      "See total shares, total invested and average price instantly.",
      "Plan ahead: check how buying more lowers or raises your average.",
    ],
    howItWorks: [
      "Enter the quantity and price for each buy.",
      "Average price = total amount invested ÷ total shares.",
      "Add a planned buy to see your new average before you place it.",
    ],
    forWho:
      "Investors who average down or build positions in parts and want their true cost per share without a spreadsheet.",
  },
];
