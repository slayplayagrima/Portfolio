// Projects shown in the Selected Work section. Edit here to update the site.
// To add a real screenshot, put it in public/work/<slug>.png and set `image`.

export type Category = "Web" | "AI/ML" | "Data" | "Quant";
// The two groups the Work filters use.
export type Group = "AI/ML" | "Full Stack";

// Extra detail for a project's case study page. Everything is optional, and
// the page only shows what is filled in.
export type CaseStudy = {
  role?: string;
  timeline?: string;
  team?: string;
  overview?: string;
  highlights?: { title: string; body: string }[];
  outcome?: string;
  // Screenshots in public/work/, e.g. "/work/ascend-1.png".
  shots?: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  categories: Category[];
  group: Group;
  stack: string[];
  year?: string;
  live?: string;
  github?: string;
  image?: string;
  caseStudy?: CaseStudy;
  // Two colours for the generated cover when there is no screenshot.
  tint: [string, string];
};

export const filters: ("All" | Group)[] = ["All", "AI/ML", "Full Stack"];

export const projects: Project[] = [
  {
    slug: "ascend",
    title: "Ascend",
    summary:
      "A real-time trading simulator: live market prices over WebSockets, buy and sell execution, server-side PnL and portfolio analytics.",
    categories: ["Web", "Quant"],
    group: "Full Stack",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Socket.IO"],
    year: "2025",
    live: "https://ascendproject.vercel.app/",
    tint: ["#d6457a", "#3b0f1f"],
    caseStudy: {
      role: "Full-stack developer",
      timeline: "December 2025",
      overview:
        "Ascend is a trading simulator for practising with real market data without risking real money. Prices stream in live, trades execute instantly, and the dashboard tracks profit and loss as the market moves.",
      highlights: [
        {
          title: "Real-time market sync",
          body: "Live stock market APIs feed a Socket.IO WebSocket layer, so every open portfolio updates the moment prices change.",
        },
        {
          title: "Trade execution and PnL",
          body: "Buy and sell workflows with profit and loss computed on the server, plus holdings management and dynamic capital tracking.",
        },
        {
          title: "Data model and security",
          body: "A PostgreSQL schema designed with Prisma ORM, JWT-based authentication and protected routes.",
        },
        {
          title: "Analytics dashboards",
          body: "Portfolio performance metrics, watchlists and live trend charts that make the numbers easy to read at a glance.",
        },
      ],
    },
  },
  {
    slug: "belong",
    title: "Belong",
    summary:
      "A role-based animal adoption platform that connects adopters with NGOs through live listings and approval workflows.",
    categories: ["Web"],
    group: "Full Stack",
    stack: ["React", "TypeScript", "React Query", "Tailwind CSS", "Vite"],
    year: "2026",
    live: "https://belong-gilt.vercel.app/",
    tint: ["#e2a36b", "#2c1a0e"],
  },
  {
    slug: "lunivo",
    title: "Lunivo",
    summary: "An investment tracker for young investors to follow their holdings and see how their money grows.",
    categories: ["Web", "Quant"],
    group: "Full Stack",
    stack: ["React", "TypeScript"],
    live: "https://lunivo.vercel.app/",
    tint: ["#8fb3a0", "#0f2219"],
  },
  {
    slug: "parsemind",
    title: "ParseMind",
    // placeholder: replace with a one-line description of what ParseMind does
    summary: "An AI project built with Python. Description coming soon.",
    categories: ["AI/ML"],
    group: "AI/ML",
    stack: ["Python", "AI"],
    live: "https://parse-mind-five.vercel.app/",
    tint: ["#a99ae8", "#16112e"],
  },
  {
    slug: "leetgitsync",
    title: "LeetGitSync",
    summary: "A Chrome extension that pushes every accepted LeetCode solution to GitHub automatically.",
    categories: ["Web"],
    group: "Full Stack",
    stack: ["JavaScript", "Chrome Extension", "GitHub API"],
    tint: ["#e8c36b", "#241c08"],
  },
  {
    slug: "crime-forecasting",
    title: "Crime Forecasting",
    summary:
      "EDA and forecasting on about 400K FBI crime records, with a Looker Studio dashboard of hotspots, peak hours and yearly trends.",
    categories: ["Data"],
    group: "AI/ML",
    stack: ["Python", "Google Colab", "Looker Studio"],
    tint: ["#7fa6d9", "#0d1726"],
  },
  {
    slug: "income-insights",
    title: "Income Insights",
    summary:
      "Feature engineering and hypothesis testing on 48K+ census records to understand and predict income, visualised in Tableau.",
    categories: ["Data", "AI/ML"],
    group: "AI/ML",
    stack: ["Python", "Pandas", "NumPy", "Tableau"],
    year: "2026",
    tint: ["#e88fa6", "#2a0f17"],
  },
  {
    slug: "market-forecasting",
    title: "Market Forecasting",
    summary: "Time-series forecasting of market prices with ARIMA and Prophet, presented in a Power BI dashboard.",
    categories: ["Quant", "Data"],
    group: "AI/ML",
    stack: ["Python", "ARIMA", "Prophet", "Power BI"],
    tint: ["#c9a2e0", "#1d1026"],
  },
];
