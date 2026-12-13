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
    focus: "Insurance · Energy · finance",
    headline: "14 C-suite reports for QIC",
    summary: "Executive BI and data validation for MENA insurance, financial services, renewable energy and ports clients.",
    clients: ["Qatar Insurance Group", "financial services client (via client)", "Adani Green Energy"],
    highlights: [
      { result: "14 C-suite reports", detail: "Power BI for the CFO, Senior VP and C-suite at QIC: profitability, claims, loss ratio, disease burden. Built to UAE data governance standards." },
      { result: "2 days → 2 hrs", detail: "Automated the Power BI to PowerPoint client reporting pipeline, a 90%+ turnaround cut." },
      { result: "1,000+ energy plants", detail: "5 Power BI reports tracking real-time cash flow and operational KPIs for Adani Green Energy." },
      { result: "Client figures verified", detail: "SQL validation and reconciliation of financial services dashboards for client clients, including financial services client." },
    ],
    stack: ["SQL", "Power BI", "DAX", "Power Query", "Azure Data Lake"],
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
    focus: "BFSI · Real estate",
    headline: "+15% brokerage revenue",
    summary: "Data warehouse and BFSI reporting across stock brokerage, real estate and insurance.",
    highlights: [
      { result: "Master EDW", detail: "Led architecture of the enterprise data warehouse: tables, views, stored procedures and ETL on SQL Server." },
      { result: "+15% revenue", detail: "Inactive account analytics that lifted brokerage revenue." },
      { result: "30% in NPAs", detail: "Reporting that showed 30% of real estate revenue was locked in non-performing assets." },
      { result: "Team of 3", detail: "Led analysts through requirements, sprint planning and Power BI delivery." },
    ],
    stack: ["SQL Server", "SSMS", "ETL", "Power BI", "DAX"],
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
    summary: "Reporting and data quality for the Academics department.",
    highlights: [
      { result: "Automated", detail: "Power BI reports and reporting pipelines that replaced manual reporting across business units." },
      { result: "Clean ERP data", detail: "SQL integration, transformation and validation for ERP data." },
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
