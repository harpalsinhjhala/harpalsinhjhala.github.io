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
      { value: 90, suffix: "%+", label: "Reporting turnaround cut", visual: "turnaround" },
      { value: 14, label: "C-suite Power BI reports" },
    ],
    points: [
      "Reports for the CFO, Senior VP and C-suite: profitability, claims ratio, loss ratio and disease burden.",
      "Power BI to PowerPoint automation took a 2 day task to under 2 hours.",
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
      { value: 3, label: "Analyst team led" },
    ],
    points: [
      "Architected the master enterprise data warehouse on SQL Server: views, stored procedures, ETL.",
      "Inactive account analytics that helped relationship managers win back revenue.",
    ],
  },
  {
    client: "Adani Green Energy",
    via: "WhiteBlue Cloud Services",
    sector: "India · Renewable energy",
    stats: [{ value: 1000, suffix: "+", label: "Energy plants on one view" }],
    points: [
      "5 Power BI reports on real-time cash flow and operational KPIs.",
      "One semantic model with drill-through, so KPIs match across every report.",
    ],
  },
  {
    client: "financial services client",
    via: "client",
    sector: "US · financial services",
    stats: [{ text: "SQL-verified", label: "Dashboard figures" }],
    points: [
      "SQL validation of financial services analytics for client clients, including financial services client.",
      "Reconciled source data against dashboard outputs to confirm every reported figure.",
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
