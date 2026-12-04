import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "grant-tracking-log",
  title: "Grant Tracking Log",
  description:
    "Keep every grant, funder, deadline, dollar amount and report due date in one simple log.",
  whenToUse:
    "Use this log to keep track of every grant your organization applies for or receives, from the first letter of inquiry through the final report. It gives your team one place to see what is pending, what was awarded, when money is expected and when reports are due, so deadlines are not missed. The single-award section on the second page helps you track money received from a foundation or other funder and how much remains to spend. Update it whenever a status changes and review it at staff or finance committee meetings.",
  category: "grants",
  tags: ["Funding", "Recordkeeping", "Reporting", "Budgeting"],
  audience: ["Staff", "Administrators", "Board"],
  keywords: [
    "foundation", "grant money", "track grants", "grant tracker", "funder", "deadlines",
    "award", "restricted funds", "grant calendar", "grant pipeline", "report due",
    "application due", "money we got", "grant balance", "grant spending", "LOI",
  ],
  purpose:
    "To track all grant applications and awards for [Organization Name], including funders, amounts, key dates, status, restrictions and reporting deadlines, and to monitor spending of individual awards.",
  body: [
    { type: "heading", text: "1. Log Information" },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Fiscal year" },
        { label: "Maintained by" },
        { label: "Last updated" },
      ],
    },
    { type: "heading", text: "2. Status Key" },
    {
      type: "list",
      items: [
        "P = Prospect (researching, not yet applied)",
        "L = Letter of inquiry (LOI) submitted",
        "S = Full application submitted / pending decision",
        "A = Awarded",
        "D = Declined",
        "C = Closed (final report submitted and accepted)",
      ],
    },
    { type: "heading", text: "3. Grant Summary" },
    {
      type: "note",
      text: "One line per grant. Use the grant number from the award letter if one is assigned.",
    },
    {
      type: "table",
      columns: ["Funder / grant number", "Program or project", "Amount requested", "Amount awarded", "Status", "Program contact (name, email)"],
      widths: [3, 3, 2, 2, 1, 3],
      rows: 10,
    },
    { type: "heading", text: "4. Key Dates" },
    {
      type: "table",
      columns: ["Funder", "LOI due / sent", "Application due", "Decision expected", "Award / start date", "Report(s) due"],
      widths: [3, 2, 2, 2, 2, 2],
      rows: 10,
    },
    { type: "heading", text: "5. Restrictions and Conditions" },
    {
      type: "table",
      columns: ["Funder", "Restricted to (program, purpose, time period)", "Grant period", "Special conditions (match, site visit, recognition)"],
      widths: [2, 4, 2, 4],
      rows: 6,
    },
    { type: "heading", text: "6. Single Award Tracking (one per award)" },
    {
      type: "note",
      text: "Copy this page for each grant you receive. It shows how much has arrived, how much has been spent, and what is left.",
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Funder" },
        { label: "Grant number" },
        { label: "Total amount awarded", hint: "($)" },
        { label: "Grant period", hint: "(from / to)" },
        { label: "Account / grant code" },
        { label: "Restricted?", hint: "(yes / no, purpose)" },
      ],
    },
    { type: "paragraph", text: "Payments received from funder" },
    {
      type: "table",
      columns: ["Date received", "Check / transfer #", "Amount received", "Received to date", "Remaining to be paid", "Recorded by"],
      widths: [2, 2, 2, 2, 2, 2],
      rows: 4,
    },
    { type: "paragraph", text: "Spending against this award" },
    {
      type: "table",
      columns: ["Period / month", "Budget line", "Amount spent", "Spent to date", "Remaining balance", "Notes"],
      widths: [2, 3, 2, 2, 2, 3],
      rows: 6,
    },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Interim report due" },
        { label: "Final report due" },
        { label: "Report submitted on" },
      ],
    },
    {
      type: "note",
      text: "Tip: Reconcile this page with your accounting records each month, and alert the funder early if you expect to under-spend or need a budget change.",
    },
  ],
};

export default form;
