// Profile, contact details and the hero section (headline, photo, SQL console rows).

export const profile = {
  name: "Harpal Sinh Jhala",
  initials: "HJ",
  title: "Microsoft Fabric & Azure Data Engineer · Analytics Engineering",
  jobTitle: "Senior Data Analyst",
  // Hero statement: `lead` renders bright (`leadAccent` in amber), `pipeline` as a lit-up stack chain,
  // `line` muted beneath, then the `deliveredFor` client row.
  lead: "Every trusted number starts as a messy source table.",
  leadAccent: "I engineer the path in between.",
  pipeline: ["Sources", "Pipelines", "Bronze", "Silver", "Gold", "Semantic model", "C-suite decisions"],
  line: "I build data platforms on Microsoft Fabric and Azure: ingestion pipelines, lakehouses and warehouses, star-schema models and the Power BI that CFOs decide on. AI speeds up every step; I reconcile every number back to source.",
  deliveredFor: ["Qatar Insurance Group", "financial services client (via client)", "Adani Green Energy", "Kunvarji Group", "BYJU'S"],
  proof: [
    { value: "2 days → 2 hrs", label: "Pipeline automated", context: "Qatar Insurance Group" },
    { value: "Enterprise DW", label: "Built from scratch", context: "Kunvarji Group" },
    { value: "1,000+", label: "Plants, one model", context: "Adani Green Energy" },
  ],
  tags: ["Microsoft Fabric", "Azure", "Data Engineering", "Lakehouse", "SQL", "Python"],
  location: "Ahmedabad, India",
  email: "harpalsinh13@gmail.com",
  linkedin: "https://www.linkedin.com/in/harpal-sinh-jhala/",
  github: "https://github.com/harpalsinhjhala",
  openTo: "Open to Data Engineer roles on Microsoft Fabric and Azure, and to Analytics Engineering roles where the pipelines, the model and the numbers are mine to own.",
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
  query: "SELECT client, built, impact FROM onelake.gold.fact_deliveries ORDER BY impact DESC;",
  rows: [
    {
      client: "Qatar Insurance Group",
      built: "Automated Power BI to PowerPoint reporting pipeline, 14 C-suite reports on Azure Data Lake data",
      impact: "2 days → 2 hrs",
    },
    {
      client: "financial services client",
      built: "SQL validation and reconciliation of financial services dashboards, via client",
      impact: "figures verified",
    },
    {
      client: "Kunvarji Group",
      built: "Enterprise SQL Server warehouse: ETL, stored procedures, views, inactive-account marts",
      impact: "+15% revenue",
    },
    {
      client: "Kunvarji · Real Estate",
      built: "Profitability and client segmentation model",
      impact: "30% NPA revenue found",
    },
    {
      client: "Adani Green Energy",
      built: "Multi-source SQL + Power Query integration into one semantic model, 5 reports",
      impact: "1,000+ energy plants",
    },
    {
      client: "BYJU'S",
      built: "Automated reporting pipelines, SQL validation for ERP data quality",
      impact: "manual effort cut",
    },
  ],
};
