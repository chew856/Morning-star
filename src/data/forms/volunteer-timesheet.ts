import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "volunteer-timesheet",
  title: "Volunteer Timesheet",
  description:
    "Log volunteer hours by date and activity, with supervisor initials and a signed certification of the total.",
  whenToUse:
    "Use this timesheet to record the hours an individual volunteer gives over a week, month or other period. Accurate hours help you recognize volunteers, report community impact to funders and your board, and document service hours for students, court programs or employer matching programs. Ask volunteers to fill in each shift as they go, have a supervisor initial each entry, and total and sign the sheet at the end of the period. Keep completed timesheets with your volunteer records.",
  category: "volunteers",
  tags: ["People & Workers", "Time Tracking", "Recordkeeping", "Reporting", "Signature Required"],
  audience: ["Volunteers", "Administrators"],
  keywords: [
    "volunteer shift", "event volunteers", "timesheet", "time sheet", "volunteer hours", "hours log", "sign in", "sign out",
    "service hours", "community service", "log hours", "track hours", "time log",
    "attendance", "volunteer log", "hours verification", "court ordered hours", "student service hours",
  ],
  purpose:
    "To record the dates, times and activities of a volunteer's service with [Organization Name] and verify the total hours given.",
  body: [
    { type: "heading", text: "Volunteer Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Volunteer name" },
        { label: "Phone / email" },
        { label: "Volunteer role / program" },
        { label: "Supervisor" },
      ],
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Period start date" },
        { label: "Period end date" },
      ],
    },
    {
      type: "checkboxes",
      label: "Hours are being recorded for (check if applicable)",
      inline: true,
      options: ["General volunteering", "School / student service hours", "Court-ordered community service", "Employer volunteer program", "Other: ____________"],
    },
    { type: "heading", text: "Hours Log" },
    {
      type: "note",
      text: "Record each shift on its own line. Round to the nearest quarter hour and subtract any unpaid breaks. Your supervisor should initial each entry.",
    },
    {
      type: "table",
      columns: ["Date", "Time in", "Time out", "Hours", "Activity / task performed", "Supervisor initials"],
      widths: [2, 2, 2, 1, 5, 2],
      rows: 15,
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Total hours this period" },
        { label: "Cumulative hours to date", hint: "(optional)" },
      ],
    },
    { type: "fields", fields: [{ label: "Comments", lines: 2 }] },
    { type: "heading", text: "Certification" },
    {
      type: "paragraph",
      text: "Volunteer: I certify that the hours recorded above are true and accurate and represent unpaid volunteer service given to [Organization Name].",
    },
    {
      type: "paragraph",
      text: "Supervisor: I certify that, to the best of my knowledge, the volunteer named above performed the service and hours recorded on this timesheet.",
    },
    { type: "signatures", signers: ["Volunteer", "Supervisor / volunteer coordinator"] },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Supervisor title" },
        { label: "Supervisor phone / email (for verification)" },
      ],
    },
    {
      type: "note",
      text: "Office use: Hours entered in volunteer database on ________  by ________",
    },
  ],
};

export default form;
