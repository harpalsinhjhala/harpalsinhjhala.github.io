// "Experience" section: jobs and education, newest first.

export type Role = {
  role: string;
  org: string;
  start: string; // YYYY-MM
  end: string | null; // null = present
  startLabel: string;
  endLabel: string;
  summary: string; // one line: what the job was
  focus?: string; // sector line on the career-path overview
  headline?: string; // signature result on the career-path overview
  clients?: string[];
  // Each highlight leads with its result so the eye lands on the number first.
  highlights: { result: string; detail: string }[];
  stack: string[];
  award?: string;
  kind: "work" | "education";
};

export const experience: Role[] = [
  {
    role: "Senior Data Analyst",
    org: "WhiteBlue Cloud Services",
    start: "2025-03",
    end: null,
    startLabel: "Mar 2025",
    endLabel: "Present",
    focus: "Azure · Insurance · Energy · finance",
    headline: "Reporting pipeline: 2 days → 2 hrs",
    summary: "Data pipelines, integration, reconciliation and executive BI on Azure for MENA insurance, financial services, renewable energy and ports clients.",
    clients: ["Qatar Insurance Group", "financial services client (via client)", "Adani Green Energy"],
    highlights: [
      { result: "2 days → 2 hrs", detail: "Automated the QIC client reporting pipeline from Power BI to PowerPoint, a 90%+ turnaround cut." },
      { result: "Client figures reconciled", detail: "SQL validation logic and source-to-dashboard reconciliation for financial services analytics at client clients, including financial services client." },
      { result: "1,000+ plants, one model", detail: "Integrated operational and financial sources with SQL and Power Query into one semantic model behind 5 Adani Green Energy reports." },
      { result: "14 C-suite reports", detail: "Power BI on Azure Data Lake data for the CFO, Senior VP and C-suite at QIC, built to UAE data governance standards." },
    ],
    stack: ["Azure Data Lake", "SQL", "Power Query", "Semantic models", "Power BI", "DAX"],
    award: "Champion of Customer Trust 2025",
    kind: "work",
  },
  {
    role: "BI Developer",
    org: "Kunvarji Group (Techaxion)",
    start: "2024-02",
    end: "2025-03",
    startLabel: "Feb 2024",
    endLabel: "Mar 2025",
    focus: "Data warehousing · BFSI",
    headline: "Built the enterprise DW",
    summary: "Designed and built the SQL Server enterprise data warehouse behind BFSI reporting for stock brokerage, real estate and insurance.",
    highlights: [
      { result: "Enterprise DW", detail: "Architected the master data warehouse on SQL Server from the ground up: star schemas, tables, views, stored procedures and ETL feeding every business line." },
      { result: "+15% revenue", detail: "Inactive account analytics that lifted brokerage revenue." },
      { result: "30% in NPAs", detail: "Reporting that showed 30% of real estate revenue was locked in non-performing assets." },
      { result: "Team of 3", detail: "Led analysts through requirements, sprint planning and Power BI delivery." },
    ],
    stack: ["SQL Server", "T-SQL", "Stored procedures", "ETL", "Star schema", "Power BI"],
    award: "Star Performer 2024",
    kind: "work",
  },
  {
    role: "Data Analyst",
    org: "BYJU'S",
    start: "2022-09",
    end: "2023-09",
    startLabel: "Sep 2022",
    endLabel: "Sep 2023",
    focus: "Edtech",
    headline: "Automated academic reporting",
    summary: "Reporting pipelines and ERP data quality for the Academics department.",
    highlights: [
      { result: "Automated", detail: "Power BI reports and reporting pipelines that replaced manual reporting across business units." },
      { result: "Clean ERP data", detail: "SQL integration, transformation and validation that kept ERP data reporting-ready." },
    ],
    stack: ["SQL", "Power BI", "Excel"],
    kind: "work",
  },
  {
    role: "B.E. Electrical Engineering",
    org: "Gujarat Technological University",
    start: "2018-08",
    end: "2022-06",
    startLabel: "2018",
    endLabel: "2022",
    summary: "Bachelor of Engineering.",
    highlights: [],
    stack: [],
    kind: "education",
  },
];
