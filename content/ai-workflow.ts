// "How I work with AI" section.

// The working loop. Snippets are illustrative of each step, not claims about a specific project.
export const aiWorkflow = [
  {
    step: "Direct",
    owner: "me",
    text: "I define the business question, the grain and the data model before any code exists.",
    snippet: ["-- question: which clients went inactive?", "-- grain: one row per client per month", "-- layers: bronze → silver → gold star schema"],
  },
  {
    step: "Accelerate",
    owner: "ai agents",
    text: "AI agents draft the pipelines, SQL, DAX and report UI in minutes, not days.",
    snippet: ["> claude: draft the ingestion pipeline", "> claude: write gold-layer T-SQL views", "✓ drafts ready for review"],
  },
  {
    step: "Verify",
    owner: "me",
    text: "I reconcile every number against source, because executives act on it.",
    snippet: ["SELECT COUNT(*), SUM(amount) FROM bronze.orders;", "-- compare with gold + dashboard total", "✓ match, or back to drafting"],
  },
];

// Work delivered with this loop.
export const aiProof = [
  { label: "AI Sales Analytics", detail: "Fabric lakehouse to D3, built by Claude Code agents I directed", href: "/projects/ai-sales-analytics/" },
  { label: "Blinkit Pulse Analytics", detail: "My model, 44 validated DAX measures; layout by Claude Code", href: "/projects/blinkit-pulse-analytics/" },
  { label: "Car Theft Analytics + AI", detail: "My model and DAX, report built by Claude Code", href: "/projects/car-theft-analytics/" },
  { label: "client · financial services client", detail: "AI-accelerated SQL, every output validated" },
];
