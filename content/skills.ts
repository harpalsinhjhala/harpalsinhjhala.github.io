// "Skills" section.

// Rendered as tables in a schema explorer. No proficiency scores on purpose.
export const skills: { table: string; label: string; columns: string[] }[] = [
  { table: "bi_visualisation", label: "BI and Visualisation", columns: ["Power BI", "Tableau", "DAX", "Power Query (M)", "Semantic Modelling", "Excel"] },
  {
    table: "data_engineering",
    label: "Data Engineering",
    columns: ["SQL", "T-SQL", "SQL Server", "Stored Procedures", "SSIS", "ETL/ELT Pipelines", "Star Schema Modelling", "Data Warehousing", "Data Validation"],
  },
  { table: "cloud", label: "Cloud", columns: ["Microsoft Fabric", "OneLake", "Azure Data Factory", "Azure Data Lake"] },
  { table: "ai_automation", label: "AI and Automation", columns: ["Claude Code", "AI assisted analytics engineering", "Python", "Power Automate", "Git"] },
  {
    table: "business",
    label: "Business",
    columns: ["Requirement Gathering", "Stakeholder Management", "Agile Sprint Planning", "Financial and MIS Reporting"],
  },
];

export const domains = ["Insurance", "Mortgage Servicing", "Stock Brokerage", "Real Estate", "Banking", "Energy"];
