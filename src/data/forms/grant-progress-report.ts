import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "grant-progress-report",
  title: "Grant Progress Report",
  description:
    "Report to a funder on outcomes, activities, challenges and spending during a grant period.",
  whenToUse:
    "Use this template when a funder asks for an interim or final report on a grant, or adapt it as an internal check-in on grant-funded work. It walks you through comparing what you promised with what you achieved, explaining any changes, and summarizing how the money was spent. If your funder provides its own report form or online portal, use theirs and draw on this template to gather your answers. Have program and finance staff complete it together so the numbers and the story match.",
  category: "grants",
  tags: ["Funding", "Reporting", "Budgeting", "Recordkeeping", "Signature Required"],
  audience: ["Funders", "Staff", "Administrators"],
  keywords: [
    "grant report", "interim report", "final report", "progress report", "funder report",
    "outcomes", "results", "impact", "foundation report", "accountability",
    "budget vs actual", "deliverables", "milestones", "success stories",
  ],
  purpose:
    "To report to [Funder Name] on the progress, outcomes and use of funds for the grant awarded to [Organization Name] during the reporting period below.",
  body: [
    { type: "heading", text: "1. Grant Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Organization name" },
        { label: "Funder" },
        { label: "Grant number" },
        { label: "Program / project name" },
        { label: "Amount awarded", hint: "($)" },
        { label: "Grant period", hint: "(from / to)" },
        { label: "Reporting period", hint: "(from / to)" },
        { label: "Date submitted" },
      ],
    },
    {
      type: "checkboxes",
      label: "Report type",
      inline: true,
      options: ["Interim / progress report", "Final report", "Other: ____________"],
    },
    {
      type: "fields",
      columns: 2,
      fields: [{ label: "Report contact (name and title)" }, { label: "Phone / email" }],
    },
    { type: "heading", text: "2. Summary" },
    {
      type: "fields",
      fields: [{ label: "Brief summary of progress this period (3 to 5 sentences)", lines: 4 }],
    },
    { type: "heading", text: "3. Outcomes Compared with Goals" },
    {
      type: "note",
      text: "List each goal or measurable outcome from your proposal. Include numbers wherever possible.",
    },
    {
      type: "table",
      columns: ["Goal / outcome", "Target", "Achieved to date", "% of target", "Comments"],
      widths: [4, 2, 2, 1, 3],
      rows: 5,
    },
    { type: "heading", text: "4. Activities Completed" },
    {
      type: "fields",
      fields: [
        { label: "Key activities, services or events delivered this period", lines: 4 },
        { label: "Number of people served and who they are", lines: 2 },
      ],
    },
    { type: "heading", text: "5. Challenges and Changes" },
    {
      type: "fields",
      fields: [
        { label: "Challenges or delays encountered and how you responded", lines: 3 },
        { label: "Any changes to the project plan, timeline, staffing or budget", lines: 2 },
      ],
    },
    { type: "heading", text: "6. Budget Summary" },
    {
      type: "table",
      columns: ["Budget category", "Approved budget", "Spent this period", "Spent to date", "Remaining", "Explanation of variance"],
      widths: [3, 2, 2, 2, 2, 3],
      rows: [
        ["Personnel", "", "", "", "", ""],
        ["Program supplies and materials", "", "", "", "", ""],
        ["Contractors / consultants", "", "", "", "", ""],
        ["Other: ____________", "", "", "", "", ""],
        ["TOTAL", "", "", "", "", ""],
      ],
    },
    { type: "heading", text: "7. Stories and Lessons Learned" },
    {
      type: "fields",
      fields: [
        { label: "A story or quote that shows the difference this grant made (with permission)", lines: 3 },
        { label: "What have you learned that will shape the work going forward?", lines: 2 },
      ],
    },
    { type: "heading", text: "8. Next Steps" },
    {
      type: "fields",
      fields: [{ label: "Planned activities and goals for the next period (or sustainability plan if final)", lines: 3 }],
    },
    {
      type: "checkboxes",
      label: "Attachments",
      inline: true,
      options: ["Financial statement", "Photos", "Participant data", "Media coverage", "Other"],
    },
    { type: "heading", text: "9. Certification" },
    {
      type: "paragraph",
      text: "I certify that the information in this report is accurate and complete to the best of my knowledge, and that grant funds were used for the purposes described in the grant agreement with [Funder Name].",
    },
    { type: "signatures", signers: ["Executive director or authorized officer", "Finance officer (optional)"] },
  ],
};

export default form;
