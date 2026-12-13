// Profile, contact details and the hero section (headline, photo, SQL console rows).

export const profile = {
  name: "Harpal Sinh Jhala",
  initials: "HJ",
  title: "AI Driven Analytics & Data Engineer · BI Developer",
  jobTitle: "Senior Data Analyst",
  // Hero statement: `lead` renders bright (`leadAccent` in amber), `pipeline` as a lit-up stack chain,
  // `line` muted beneath, then the `deliveredFor` client row.
  lead: "Data doesn't lie. Most businesses just don't know how to read it.",
  leadAccent: "I fix that.",
  pipeline: ["SQL", "Fabric", "Power BI", "Tableau", "AI", "C-suite decisions"],
  line: "I build the warehouses, data models and dashboards that CFOs and C-suites make decisions on, with AI speeding up every step and me checking every number.",
  deliveredFor: ["Qatar Insurance Group", "financial services client (via client)", "Adani Green Energy", "Kunvarji Group", "BYJU'S"],
  proof: [
    { value: "2 days → 2 hrs", label: "Reporting turnaround", context: "Qatar Insurance Group" },
    { value: "+15%", label: "Brokerage revenue", context: "Kunvarji Group" },
    { value: "1,000+", label: "Energy plants on one view", context: "Adani Green Energy" },
  ],
  tags: ["Data Engineering", "Azure", "Python", "BFSI", "Insurance", "MENA"],
  location: "Ahmedabad, India",
  email: "harpalsinh13@gmail.com",
  linkedin: "https://www.linkedin.com/in/harpal-sinh-jhala/",
  github: "https://github.com/harpalsinhjhala",
  openTo: "Open to Senior BI, Analytics Engineering and Data Analyst roles.",
  heroImage: {
    src: "/images/hero",
    alt: "Illustrated portrait of Harpal Sinh Jhala holding a laptop of dashboards and a coffee, in front of SQL and financial charts",
    width: 1024,
    height: 1280,
  },
  aboutImage: { src: "/images/about", alt: "Harpal Sinh Jhala on a clifftop in Goa, looking out over the sea at sunset", width: 1500, height: 2000 },
};

// Rows returned by the hero SQL console: what was delivered, to whom, and what it changed.
export const sqlImpact = {
  query: "SELECT client, delivered, impact FROM harpal_jhala.deliveries ORDER BY impact DESC;",
  rows: [
    {
      client: "Qatar Insurance Group",
      delivered: "14 C-suite Power BI reports, Power BI to PowerPoint automation",
      impact: "2 days → 2 hrs",
    },
    {
      client: "financial services client",
      delivered: "SQL validation and reconciliation of financial services dashboards, via client",
      impact: "figures verified",
    },
    {
      client: "Kunvarji Group",
      delivered: "Enterprise SQL Server warehouse, ETL, inactive account analytics",
      impact: "+15% revenue",
    },
    {
      client: "Kunvarji · Real Estate",
      delivered: "Profitability and client segmentation model",
      impact: "30% NPA revenue found",
    },
    {
      client: "Adani Green Energy",
      delivered: "5 Power BI reports on cash flow and operational KPIs",
      impact: "1,000+ energy plants",
    },
    {
      client: "BYJU'S",
      delivered: "Automated Power BI pipelines, SQL data quality for ERP",
      impact: "manual effort cut",
    },
  ],
};
