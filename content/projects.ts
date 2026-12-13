// "Projects" section and each /projects/<slug> case study page. Order here = order on the site.

export type FlowNode = { label: string; detail?: string };

export type Project = {
  slug: string;
  title: string;
  domain: string;
  stack: string[];
  outcome: string;
  featured?: boolean;
  embed: { kind: "powerbi" | "web" | "app"; url: string; title: string };
  repo?: string;
  preview: string; // base path without extension, see scripts/optimize-images.mjs
  previewSize: [number, number];
  previewAlt: string;
  caseStudy: {
    problem: string;
    data: string[];
    approach: string[];
    flow: FlowNode[];
    flowNote?: string;
    impact: string[];
    tools: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "ai-sales-analytics",
    title: "AI Sales Analytics",
    domain: "Data Engineering · Microsoft Fabric",
    featured: true,
    stack: ["Microsoft Fabric", "OneLake Lakehouse", "SQL endpoint", "Entra ID", "T-SQL", "Python", "D3.js", "Claude Code"],
    outcome:
      "End-to-end on Microsoft Fabric: a OneLake lakehouse read over the SQL analytics endpoint with Entra ID auth, a Python extract pipeline, and an interactive D3 dashboard. Built by Claude Code agents I directed and reviewed.",
    embed: { kind: "web", url: "https://harpalsinhjhala.github.io/ai-sales-analytics/", title: "AI Sales Analytics live dashboard" },
    repo: "https://github.com/harpalsinhjhala/ai-sales-analytics",
    preview: "/projects/ai-sales",
    previewSize: [1440, 810],
    previewAlt: "AI Sales Analytics dashboard with KPI cards, monthly trend and country by product heatmap",
    caseStudy: {
      problem:
        "Show that an end-to-end analytics product, from governed cloud data to a dashboard people can use, can be built quickly with AI agents doing the drafting and a BI engineer owning the decisions.",
      data: [
        "Source table dbo.sample_data in a Microsoft Fabric Lakehouse on OneLake: Microsoft's public financial sample, 700 rows.",
        "Read through the SQL analytics endpoint with T-SQL, signing in with Microsoft Entra ID.",
      ],
      approach: [
        "Python pipeline (mssql-python, azure-identity) exports and shapes the table.",
        "A build script combines the page source and the CSV into one self-contained HTML file.",
        "Claude Code agents drafted the analysis, dashboard design and code. I set the questions and reviewed the output.",
        "Dashboard: headline KPIs vs the same months of 2013, auto-picked insights, monthly trend, breakdowns, a country by product heatmap, year over year and a searchable data table.",
      ],
      flow: [
        { label: "OneLake Lakehouse", detail: "dbo.sample_data" },
        { label: "SQL analytics endpoint", detail: "T-SQL · Entra ID" },
        { label: "Python pipeline", detail: "mssql-python · azure-identity" },
        { label: "D3 dashboard", detail: "GitHub Pages" },
      ],
      flowNote: "Claude Code agents drafted each stage. I directed and reviewed.",
      impact: [
        "A working Fabric to dashboard pipeline, refreshable with three commands.",
        "Works on phones, with light and dark modes.",
        "Shows the way I work: AI speeds up delivery, and I stay accountable for every number.",
      ],
      tools: ["Microsoft Fabric", "OneLake", "SQL analytics endpoint", "T-SQL", "Python", "D3.js", "Claude Code"],
    },
  },
  {
    slug: "jhala-ai-chat-with-power-bi",
    title: "Jhala AI: Chat with Power BI",
    domain: "Quick Commerce · AI + Power BI",
    stack: ["Power BI", "DAX", "MCP", "Python", "FastAPI", "Groq LLM"],
    outcome:
      "Ask the Blinkit Pulse dashboard questions in plain English. My MCP server turns them into DAX on the published Power BI model, so every answer comes from validated measures, not the LLM's memory.",
    embed: {
      kind: "app",
      url: "https://blinkit-ai-analyst.onrender.com",
      title: "Jhala AI live demo",
    },
    repo: "https://github.com/harpalsinhjhala/blinkit-ai-analyst",
    preview: "/projects/jhala-ai",
    previewSize: [1600, 900],
    previewAlt: "Blinkit Pulse Power BI dashboard on the left and the Jhala AI chat on the right answering GMV by category, highest first",
    caseStudy: {
      problem:
        "Business users want answers, not filters. Can a chatbot answer questions about a Power BI dashboard without ever making up a number?",
      data: [
        "The published Blinkit Pulse semantic model: 5,000 synthetic Blinkit orders (Kaggle, public), Mar 2023 to Nov 2024.",
        "A rules file of 43 curated measures and 23 fields with formats, warnings and suggested questions.",
        "Queried live through the Power BI executeQueries API with a service principal; the dashboard is embedded with a view-only token, so visitors don't sign in.",
      ],
      approach: [
        "MCP server in Python with tools to describe the model, list values and get measures; free-form DAX is a flagged fallback only.",
        "The LLM (Groq, tool calling) only picks measures and fields from the menu. The server writes the DAX, runs it and works out highest / lowest itself, so the AI never compares numbers by eye.",
        "Warnings when a field isn't linked to a measure (e.g. marketing spend by product category).",
        "FastAPI web app: embedded 4-page dashboard on the left, chat on the right, Plotly charts, tabs on mobile. Falls back to a second model if the main one's daily quota runs out.",
        "Built with Claude Code under my direction; I own the model, the rules and every number.",
      ],
      flow: [
        { label: "Question", detail: "plain English" },
        { label: "LLM tool calling", detail: "Groq" },
        { label: "MCP server", detail: "43 measures · 23 fields" },
        { label: "DAX on Power BI", detail: "executeQueries API" },
        { label: "Answer", detail: "text · table · chart" },
      ],
      flowNote: "Every answer has a \"How I got this\" panel listing the exact MCP queries.",
      impact: [
        "Answers match the dashboard: ₹1.10 Cr GMV from 5,000 orders, 69.4% on-time delivery, Email the best channel at 2.05x ROAS.",
        "No hallucinated numbers: the LLM chooses what to ask; Power BI does the maths.",
        "Works with any Power BI model: swap the rules file to point Jhala AI at a different dashboard.",
      ],
      tools: ["Power BI Service", "DAX", "Model Context Protocol (MCP)", "Python", "FastAPI", "Groq LLM", "Plotly", "Render", "Claude Code"],
    },
  },
  {
    slug: "car-theft-analytics",
    title: "Car Theft Analytics + AI",
    domain: "Public Safety · Star schema on Fabric",
    stack: ["Power BI", "Microsoft Fabric", "DAX", "Power Query", "Claude Code"],
    outcome:
      "New Zealand vehicle theft analysis on 4,553 records. I designed the star schema and 28 DAX measures. Claude Code built the 5-page report and theme under my direction.",
    embed: {
      kind: "powerbi",
      url: "https://app.powerbi.com/view?r=eyJrIjoiZjk1Zjk0NWUtMmUxYS00OGY4LTkxMmEtNGRjNzdjYmJjM2JhIiwidCI6IjQ5ZTI0NzNlLWI1OWQtNGE0ZS05NmU5LTdmYjQ3NDY3MjNhMyJ9",
      title: "Car Theft Analytics Power BI report",
    },
    repo: "https://github.com/harpalsinhjhala/AI-Car-Theft-Analytics",
    preview: "/projects/car-theft",
    previewSize: [1920, 1080],
    previewAlt: "Car theft analytics overview page with KPI cards, daily trend and region treemap",
    caseStudy: {
      problem:
        "How many vehicles were stolen in New Zealand, where, which vehicles, and when? And can AI build the report layer while a BI developer owns the model?",
      data: [
        "Three CSVs from NZ Police stolen vehicle records: 4,553 thefts, 138 makes, 16 regions with population and density.",
        "Period: 7 Oct 2021 to 6 Apr 2022.",
        "Cleaned in Power Query: unknown makes mapped, blanks standardised, population text converted, dates parsed.",
      ],
      approach: [
        "Me: star schema with 1 fact and 4 dimensions, 28 DAX measures in 6 display folders (time intelligence, rates per 100K, rankings), optimisation rules.",
        "Claude Code: 5 storytelling pages, custom theme, page navigation, then validated each page from screenshots.",
        "I reviewed every round and pushed back until navigation, titles and colour worked.",
      ],
      flow: [
        { label: "3 CSV files", detail: "NZ Police records" },
        { label: "Power Query", detail: "Cleaning" },
        { label: "Star schema", detail: "1 fact · 4 dims" },
        { label: "28 DAX measures", detail: "6 folders" },
        { label: "5-page report", detail: "Built by Claude Code" },
      ],
      flowNote: "I own the model. Claude Code built the report pages under review.",
      impact: [
        "Monthly thefts more than doubled, from 464 (Oct 2021) to 1,053 (Mar 2022).",
        "Auckland has 36% of thefts, but Gisborne has the highest rate at 338 per 100K.",
        "Only 4.2% of stolen vehicles are luxury makes. Toyota, stationwagons and silver cars lead.",
      ],
      tools: ["Power BI Desktop", "PBIP / TMDL", "Power Query (M)", "DAX", "Microsoft Fabric (published)", "Claude Code"],
    },
  },
  {
    slug: "blinkit-pulse-analytics",
    title: "Blinkit Pulse Analytics",
    domain: "Quick Commerce · Power BI",
    stack: ["Power BI", "DAX", "Power Query", "Python", "Claude Code"],
    outcome:
      "Quick-commerce analytics on 5,000 Blinkit sample orders: sales, the 15-minute delivery promise, customer experience and marketing ROAS, on a star schema with 44 DAX measures in ₹ lakh / crore.",
    embed: {
      kind: "powerbi",
      url: "https://app.powerbi.com/view?r=eyJrIjoiOWE5ZmZiOWYtNDY2My00YmM5LTk3MGEtOTllZDJmOWQ5NzFhIiwidCI6IjQ5ZTI0NzNlLWI1OWQtNGE0ZS05NmU5LTdmYjQ3NDY3MjNhMyJ9",
      title: "Blinkit Pulse Analytics Power BI report",
    },
    repo: "https://github.com/harpalsinhjhala/blinkit-pulse-analytics",
    preview: "/projects/blinkit",
    previewSize: [3510, 1506],
    previewAlt: "Blinkit Pulse overview page with GMV, orders, AOV, margin, on-time delivery and rating KPIs, monthly trend and GMV by category",
    caseStudy: {
      problem:
        "Where does revenue come from, how far is delivery from the 15-minute promise, how satisfied are customers, and does marketing pay back?",
      data: [
        "Blinkit Sales Dataset (Kaggle, public, synthetic): 5,000 orders, 16 Mar 2023 to 4 Nov 2024.",
        "9 raw CSVs prepared in Python into a star schema: Orders, Marketing and Inventory facts; Date, Product and Customer dimensions.",
        "Personal data dropped, source quirks fixed (actual delivery time recomputed, delay reasons kept only for late orders).",
      ],
      approach: [
        "Me: semantic model, 44 DAX measures in 8 folders, Indian number formats (₹1.10 Cr / ₹5.48 L), and every headline measure reconciled against an independent pandas calculation.",
        "Claude Code: wireframe, report layout and build automation, reviewed and published by me.",
        "4 pages (Overview, Delivery, Customers, Marketing), one insight per chart, in Blinkit's own palette.",
      ],
      flow: [
        { label: "9 raw CSVs", detail: "Kaggle sample" },
        { label: "Python prep", detail: "pandas · cleaning" },
        { label: "Star schema", detail: "3 facts · 3 dims" },
        { label: "44 DAX measures", detail: "₹ lakh / crore" },
        { label: "4-page report", detail: "Layout by Claude Code" },
      ],
      flowNote: "I own the model and the numbers. Claude Code built the report layout under review.",
      impact: [
        "₹1.10 Cr GMV from 5,000 orders at ₹2,202 average order value, 27.6% gross margin.",
        "Only 69.4% of orders arrive on time: average delivery 19.4 min against a 15-min promise.",
        "₹1.63 Cr ad spend returned ₹3.22 Cr (ROAS 1.97x); Email is the best channel at 2.05x.",
      ],
      tools: ["Power BI Desktop", "PBIP / TMDL", "DAX", "Power Query (M)", "Python (pandas)", "Claude Code"],
    },
  },
  {
    slug: "real-estate-brokerage",
    title: "Real Estate Brokerage Analytics",
    domain: "Real Estate",
    stack: ["SQL", "Power BI", "DAX"],
    outcome:
      "Profitability and client segmentation model that identified 30% of total revenue tied to NPAs, plus property performance and sales trends across verticals.",
    embed: {
      kind: "powerbi",
      url: "https://app.powerbi.com/view?r=eyJrIjoiMWY3ZDQ2Y2UtYzE3ZC00ZDMzLWI5MzgtMjkzZjU0NjA0ZmI3IiwidCI6IjQ5ZTI0NzNlLWI1OWQtNGE0ZS05NmU5LTdmYjQ3NDY3MjNhMyJ9",
      title: "Real Estate Brokerage Analytics Power BI report",
    },
    preview: "/projects/real-estate",
    previewSize: [1600, 740],
    previewAlt: "Real estate analytics Power BI report with brokerage KPIs, team and lead source charts and a project table",
    caseStudy: {
      problem:
        "Leadership needed to see where brokerage revenue really came from and how much of it was at risk in non-performing assets.",
      data: [
        "Transaction-level brokerage records: sale count, area, property value, brokerage booked, received and pending, third party payouts, lead source and team.",
      ],
      approach: [
        "SQL to shape the transaction data, a Power BI model with DAX measures on top.",
        "A brokerage waterfall from booked to net-to-company and RM revenue.",
        "Pages for brokerage, team, accrued brokerage, sales, projects, received brokerage, lead origin, expiry dates and deleted transactions.",
      ],
      flow: [
        { label: "SQL", detail: "Transaction data" },
        { label: "Power BI model", detail: "DAX measures" },
        { label: "Report", detail: "9 navigable pages" },
      ],
      impact: [
        "Identified 30% of total revenue tied to NPAs.",
        "Property performance and sales trend analytics across multiple verticals.",
      ],
      tools: ["SQL", "Power BI", "DAX"],
    },
  },
  {
    slug: "stock-brokerage",
    title: "Stock Brokerage Analytics",
    domain: "Capital Markets",
    stack: ["SQL", "Power BI", "DAX"],
    outcome:
      "Segment-wise trade and revenue analytics to find high potential HNI clients, with active and passive client tracking that helped RMs prioritise advisory effort.",
    embed: {
      kind: "powerbi",
      url: "https://app.powerbi.com/view?r=eyJrIjoiY2E4ZDYzMmItODU5NS00Nzk4LTg4NWItNjFjODMyOWU0MTgwIiwidCI6IjQ5ZTI0NzNlLWI1OWQtNGE0ZS05NmU5LTdmYjQ3NDY3MjNhMyJ9",
      title: "Stock Brokerage Analytics Power BI report",
    },
    preview: "/projects/stock-brokerage",
    previewSize: [1600, 740],
    previewAlt: "Stock brokerage analytics Power BI report with brokerage KPIs, client counts and a segment split donut",
    caseStudy: {
      problem:
        "Sales teams and relationship managers needed to know which clients had the most potential and which accounts had gone quiet.",
      data: [
        "Client trade and brokerage data: gross, net and partner brokerage, ARPU, traded and total clients, daily incremental brokerage.",
        "Split by segment (equity, derivative, commodity), team leader, direct or sub-broker and branch.",
      ],
      approach: [
        "SQL to prepare trade and revenue data, a Power BI model with DAX measures.",
        "Segment-wise trade and revenue views to surface high potential HNI clients.",
        "Active and passive client behaviour tracking.",
        "Pages for brokerage, KYC, group, team, FY trend, 30 day trend and mutual funds.",
      ],
      flow: [
        { label: "SQL", detail: "Trade and revenue data" },
        { label: "Power BI model", detail: "DAX measures" },
        { label: "Report", detail: "Segments · activity" },
      ],
      impact: [
        "Sales teams could identify high potential HNI clients.",
        "Relationship managers prioritised advisory effort using active and passive behaviour tracking.",
      ],
      tools: ["SQL", "Power BI", "DAX"],
    },
  },
  {
    slug: "hr-analytics",
    title: "HR Management Analytics",
    domain: "People Analytics",
    stack: ["SQL", "Power BI"],
    outcome:
      "Workforce analytics covering attrition patterns, hiring funnel and headcount trends. Early warning indicators surfaced to HR leadership, 20% attrition reduction.",
    embed: {
      kind: "powerbi",
      url: "https://app.powerbi.com/view?r=eyJrIjoiZmQ4NjA5NDQtOTE5NS00NzlhLWJjZDAtY2Q5NTEyMmUyMThlIiwidCI6IjQ5ZTI0NzNlLWI1OWQtNGE0ZS05NmU5LTdmYjQ3NDY3MjNhMyJ9",
      title: "HR Management Analytics Power BI report",
    },
    preview: "/projects/hr-analytics",
    previewSize: [1600, 740],
    previewAlt: "HR analytics Power BI report with headcount, joiners and leavers, employee ageing and location charts",
    caseStudy: {
      problem: "HR leadership needed to understand what drives attrition and spot it before people leave.",
      data: [
        "Employee master data across group companies: status, company, department, designation, reporting manager, location, join and resignation dates.",
      ],
      approach: [
        "SQL to prepare employee data, a Power BI model with DAX measures.",
        "Active headcount, FY joiners and leavers, 90 and 30 day joiners and leavers, average tenure of resigned employees.",
        "Tenure buckets for active and resigned staff, location split, and pages for joined vs resigned and company view.",
      ],
      flow: [
        { label: "SQL", detail: "Employee data" },
        { label: "Power BI model", detail: "DAX measures" },
        { label: "Report", detail: "Attrition drivers" },
      ],
      impact: [
        "Early warning indicators surfaced to HR leadership.",
        "20% reduction in attrition.",
      ],
      tools: ["SQL", "Power BI", "DAX"],
    },
  },
];
