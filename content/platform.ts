// "Fabric data engineering" section: the reference architecture and what I own at each layer.
// Every proof line points at real delivered work (see experience.ts and projects.ts); keep it that way.

export const platformIntro =
  "The architecture I build toward on every engagement: land data raw, clean and conform it, model it for the business, and prove it matches the source before anyone sees a number.";

export type PlatformStage = { id: string; label: string; detail: string; tech: string[] };

// Left to right through Microsoft Fabric. The "lakehouse" stage renders the medallion layers below.
export const platformStages: PlatformStage[] = [
  { id: "sources", label: "Sources", detail: "ERP, core systems, files, APIs", tech: ["SQL Server", "CSV", "REST"] },
  { id: "ingest", label: "Ingest", detail: "Scheduled, repeatable loads", tech: ["Data Factory", "Python", "T-SQL"] },
  { id: "lakehouse", label: "OneLake Lakehouse", detail: "Medallion layers", tech: [] },
  { id: "serve", label: "Serve", detail: "Warehouse and SQL endpoint", tech: ["T-SQL views", "Entra ID"] },
  { id: "model", label: "Semantic model", detail: "One version of the truth", tech: ["Power BI", "DAX"] },
  { id: "decide", label: "Decisions", detail: "C-suite reports, AI chat", tech: ["Power BI", "MCP"] },
];

export const medallion = [
  { layer: "Bronze", detail: "raw, as landed", tone: "bronze" },
  { layer: "Silver", detail: "cleaned, conformed, deduplicated", tone: "silver" },
  { layer: "Gold", detail: "star schema, business-ready", tone: "gold" },
] as const;

export const platformRails = [
  { label: "Quality gate", detail: "Row counts and totals reconciled against source at every hop", tone: "pos" },
  { label: "Governance", detail: "Entra ID access, service principals, data governance standards", tone: "muted" },
] as const;

export type Capability = {
  icon: "workflow" | "database" | "shield" | "layers";
  title: string;
  text: string;
  proof: { what: string; where: string }[];
};

export const capabilities: Capability[] = [
  {
    icon: "workflow",
    title: "Ingestion and pipelines",
    text: "Pipelines that land source data on a schedule and refresh without anyone touching a spreadsheet.",
    proof: [
      { what: "Fabric lakehouse extract over the SQL analytics endpoint, Python + Entra ID", where: "AI Sales Analytics" },
      { what: "Reporting pipeline automated from 2 days to under 2 hours", where: "Qatar Insurance Group" },
      { what: "Automated reporting pipelines replacing manual work", where: "BYJU'S" },
    ],
  },
  {
    icon: "database",
    title: "Warehousing and modelling",
    text: "Warehouses and star schemas designed around the grain the business actually asks questions at.",
    proof: [
      { what: "SQL Server enterprise warehouse built from scratch: ETL, procs, views", where: "Kunvarji Group" },
      { what: "Multi-fact star schemas with 28 to 44 tested measures", where: "Blinkit · Car Theft" },
    ],
  },
  {
    icon: "shield",
    title: "Data quality and reconciliation",
    text: "Validation logic and source-to-output reconciliation, because executives act on these numbers.",
    proof: [
      { what: "financial services figures reconciled from source to dashboard", where: "financial services client via client" },
      { what: "Every headline measure checked against an independent pandas calc", where: "Blinkit Pulse" },
      { what: "ERP integration, transformation and validation in SQL", where: "BYJU'S" },
    ],
  },
  {
    icon: "layers",
    title: "Serving and governance",
    text: "One governed semantic layer that every report, and every AI question, reads from.",
    proof: [
      { what: "Multi-source data integrated into one model for 1,000+ plants", where: "Adani Green Energy" },
      { what: "Reporting built to UAE data governance standards", where: "Qatar Insurance Group" },
      { what: "LLM answers only via DAX on the published model, service principal auth", where: "Jhala AI" },
    ],
  },
];
