import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "grant-project-budget-template",
  title: "Grant Project Budget Template",
  description:
    "Build a clear project budget and budget narrative to include with a grant proposal.",
  whenToUse:
    "Use this template when a grant application asks for a project budget, or when planning the full cost of a new program before you seek funding. It separates what you are asking this funder to pay for from other sources and in-kind support, so reviewers can see the whole picture. Fill in the budget narrative to explain how each figure was calculated. If the funder supplies its own budget form, use theirs and use this as a worksheet.",
  category: "grants",
  tags: ["Funding", "Budgeting", "Recordkeeping", "Reporting"],
  audience: ["Staff", "Administrators", "Funders", "Board"],
  keywords: [
    "grant budget", "project budget", "program budget", "proposal budget", "budget narrative",
    "budget justification", "indirect costs", "overhead", "in-kind", "matching funds",
    "cost estimate", "grant application", "personnel costs", "fringe",
  ],
  purpose:
    "To present the projected costs and funding sources for [Project Name] as part of [Organization Name]'s request to [Funder Name].",
  body: [
    { type: "heading", text: "1. Project Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Organization name" },
        { label: "Funder" },
        { label: "Project name" },
        { label: "Project period", hint: "(from / to)" },
        { label: "Amount requested", hint: "($)" },
        { label: "Prepared by / date" },
      ],
    },
    { type: "heading", text: "2. Project Expenses" },
    {
      type: "note",
      text: "Enter whole dollars. Total Project Cost = Grant Request + Other Sources / In-Kind.",
    },
    {
      type: "table",
      columns: ["Category", "Grant Request", "Other Sources / In-Kind", "Total Project Cost", "Notes / Justification"],
      widths: [3, 2, 2, 2, 4],
      rows: [
        ["Personnel (salaries and wages)", "", "", "", ""],
        ["Fringe Benefits (__% of salaries)", "", "", "", ""],
        ["Contractors / Consultants", "", "", "", ""],
        ["Travel", "", "", "", ""],
        ["Equipment", "", "", "", ""],
        ["Supplies", "", "", "", ""],
        ["Rent / Occupancy", "", "", "", ""],
        ["Evaluation", "", "", "", ""],
        ["Other Direct Costs", "", "", "", ""],
        ["Subtotal Direct Costs", "", "", "", ""],
        ["Indirect Costs (__%)", "", "", "", ""],
        ["TOTAL", "", "", "", ""],
      ],
    },
    { type: "heading", text: "3. Project Revenue Sources" },
    {
      type: "table",
      columns: ["Source", "Amount", "Status (committed / pending / planned)", "Cash or in-kind"],
      widths: [4, 2, 3, 2],
      rows: [
        ["[Funder Name] (this request)", "", "Pending", "Cash"],
        ["Other foundation grants", "", "", ""],
        ["Government grants / contracts", "", "", ""],
        ["Individual donations", "", "", ""],
        ["Earned income / fees", "", "", ""],
        ["In-kind contributions", "", "", "In-kind"],
        ["Organization funds", "", "", ""],
        ["TOTAL REVENUE", "", "", ""],
      ],
    },
    {
      type: "note",
      text: "Total revenue should equal total project cost. If it does not, explain the gap and how you will close it.",
    },
    { type: "heading", text: "4. Budget Narrative" },
    {
      type: "note",
      text: "Explain how each figure was calculated (e.g., \"Program coordinator, 0.5 FTE x $[amount] annual salary = $[amount]\").",
    },
    {
      type: "fields",
      fields: [
        { label: "Personnel and fringe (positions, FTE, rates)", lines: 3 },
        { label: "Contractors and consultants (who, what, rate)", lines: 2 },
        { label: "Travel, equipment and supplies", lines: 2 },
        { label: "Rent, evaluation and other direct costs", lines: 2 },
        { label: "Indirect cost rate and basis", lines: 2 },
        { label: "Sustainability: how the project will be funded after this grant", lines: 2 },
      ],
    },
    { type: "heading", text: "5. Review" },
    {
      type: "fields",
      columns: 2,
      fields: [{ label: "Reviewed by (finance)" }, { label: "Date" }],
    },
  ],
};

export default form;
