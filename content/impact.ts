// "Impact" section: results grouped by client.

// Impact, grouped by who it was for. Merges the old KPI strip and enterprise work panel.
// A stat is either a counted number (value) or a short verified fact (text).
export type ImpactStat = {
  value?: number;
  prefix?: string;
  suffix?: string;
  text?: string;
  label: string;
  // "turnaround" draws the real 48h -> 2h before/after bars.
  visual?: "turnaround";
};

export type ClientImpact = {
  client: string;
  via?: string;
  sector: string;
  stats: ImpactStat[];
  points: string[];
  wide?: boolean;
};

export const clientImpact: ClientImpact[] = [
  {
    client: "Qatar Insurance Group",
    via: "WhiteBlue Cloud Services",
    sector: "MENA · Insurance",
    wide: true,
    stats: [
      { value: 90, suffix: "%+", label: "Pipeline turnaround cut", visual: "turnaround" },
      { value: 14, label: "C-suite Power BI reports" },
    ],
    points: [
      "Automated the Power BI to PowerPoint reporting pipeline: a 2 day manual task now runs in under 2 hours.",
      "Reports for the CFO, Senior VP and C-suite on Azure Data Lake data: profitability, claims ratio, loss ratio and disease burden.",
      "Built to UAE data governance and compliance standards.",
    ],
  },
  {
    client: "Kunvarji Group",
    sector: "India · BFSI",
    wide: true,
    stats: [
      { value: 15, prefix: "+", suffix: "%", label: "Brokerage revenue" },
      { value: 30, suffix: "%", label: "Real estate revenue found in NPAs" },
      { text: "1 warehouse", label: "Behind every business line" },
    ],
    points: [
      "Architected the master enterprise data warehouse on SQL Server: star schemas, views, stored procedures, ETL.",
      "Inactive account marts that helped relationship managers win back revenue.",
      "Led a team of 3 analysts through requirements, sprint planning and delivery.",
    ],
  },
  {
    client: "Adani Green Energy",
    via: "WhiteBlue Cloud Services",
    sector: "India · Renewable energy",
    stats: [{ value: 1000, suffix: "+", label: "Energy plants on one view" }],
    points: [
      "Integrated operational and financial sources with SQL and Power Query into one semantic model.",
      "5 Power BI reports on real-time cash flow and operational KPIs, with KPIs matching across every report.",
    ],
  },
  {
    client: "financial services client",
    via: "client",
    sector: "US · financial services",
    stats: [{ text: "SQL-verified", label: "Dashboard figures" }],
    points: [
      "SQL validation logic that tested business rules on financial services data for client clients, including financial services client.",
      "Reconciled source data against dashboard outputs and traced every mismatch to its cause.",
    ],
  },
  {
    client: "Ports efficiency model",
    via: "WhiteBlue Cloud Services",
    sector: "Infrastructure",
    stats: [{ text: "Clearer CAPEX", label: "Planning for senior leadership" }],
    points: ["Reporting model that reduced CAPEX planning uncertainty for senior leadership."],
  },
];
