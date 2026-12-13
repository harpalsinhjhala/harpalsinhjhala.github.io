// "Skills" section.

// Rendered as tables in a schema explorer. No proficiency scores on purpose.
// `data_engineering` is the core of the desktop orbit (components/skills/SkillsOrbit.tsx); keep it the biggest group.
export const skills: { table: string; label: string; columns: string[] }[] = [
  {
    table: "data_engineering",
    label: "Data Engineering",
    columns: [
      "SQL / T-SQL",
      "Python",
      "ETL/ELT Pipelines",
      "Data Warehousing",
      "Star Schema Modelling",
      "Stored Procedures",
      "SQL Server",
      "SSIS",
      "Data Validation",
      "Data Architecture",
    ],
  },
  {
    table: "fabric_azure",
    label: "Fabric and Azure",
    columns: ["Microsoft Fabric", "OneLake", "Lakehouse", "SQL Analytics Endpoint", "Azure Data Factory", "Azure Data Lake", "Microsoft Entra ID", "Power BI Service"],
  },
  { table: "semantic_bi", label: "Semantic Layer and BI", columns: ["Power BI", "Semantic Modelling", "DAX", "Power Query (M)", "Tableau", "Excel"] },
  { table: "ai_automation", label: "AI and Automation", columns: ["Claude Code", "AI assisted data engineering", "MCP servers", "Power Automate", "Git"] },
  {
    table: "business",
    label: "Business",
    columns: ["Requirement Gathering", "Stakeholder Management", "Agile Sprint Planning", "Financial and MIS Reporting"],
  },
];

export const domains = ["Insurance", "Mortgage Servicing", "Stock Brokerage", "Real Estate", "Banking", "Energy"];
