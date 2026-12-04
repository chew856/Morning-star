import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "exit-interview-form",
  title: "Exit Interview Form",
  description:
    "Gather honest feedback from departing staff about their experience and ideas for improving the workplace.",
  whenToUse:
    "Offer an exit interview to every employee who leaves voluntarily, ideally during their last week, and consider it for long-serving volunteers too. Departing staff often share insights that current staff will not, about workload, supervision, pay, culture and why people leave. Have someone other than the person's direct supervisor conduct the interview if possible, explain that participation is voluntary, and share findings only in summary form. Look for patterns across several interviews before acting, and file the completed form separately from performance records.",
  category: "staff-hr",
  tags: ["People & Workers", "Offboarding", "Confidentiality", "Reporting"],
  audience: ["Staff", "Administrators"],
  keywords: [
    "exit interview", "leaving", "resignation", "resign", "quit", "departure",
    "departing employee", "last day", "feedback", "employee survey", "turnover",
    "retention", "why staff leave", "offboarding", "separation",
  ],
  purpose:
    "To learn from departing employees' experiences so that [Organization Name] can improve as a place to work and serve its mission.",
  body: [
    {
      type: "note",
      text: "Participation is voluntary. Your answers will be kept confidential, shared only in summary form with leadership, and will not affect your final pay, benefits or references.",
    },
    { type: "heading", text: "1. Employee Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Name (optional)" },
        { label: "Position title" },
        { label: "Department / program" },
        { label: "Supervisor" },
        { label: "Start date" },
        { label: "Last day of work" },
      ],
    },
    { type: "fields", columns: 2, fields: [{ label: "Interview conducted by" }, { label: "Interview date" }] },
    { type: "heading", text: "2. Reasons for Leaving" },
    {
      type: "checkboxes",
      label: "Main reason(s) for leaving (check all that apply)",
      options: [
        "Another job opportunity",
        "Pay or benefits",
        "Career growth or advancement",
        "Workload or schedule",
        "Relationship with supervisor or coworkers",
        "Organization culture or direction",
        "Relocation, family or personal reasons",
        "Return to school",
        "Retirement",
        "Other: ____________",
      ],
    },
    { type: "fields", fields: [{ label: "Please tell us more about your decision", lines: 3 }] },
    { type: "heading", text: "3. Your Experience" },
    {
      type: "note",
      text: "Rate each statement: 5 = Strongly agree, 4 = Agree, 3 = Neutral, 2 = Disagree, 1 = Strongly disagree.",
    },
    {
      type: "table",
      columns: ["Statement", "Rating (1–5)"],
      widths: [8, 2],
      rows: [
        ["My job matched the description I was given when I was hired.", ""],
        ["I had the training, tools and resources to do my job well.", ""],
        ["My supervisor gave me clear direction, feedback and support.", ""],
        ["My workload was manageable.", ""],
        ["I felt my contributions were recognized and valued.", ""],
        ["Pay and benefits were fair for the work I did.", ""],
        ["I felt respected and included by my coworkers.", ""],
        ["I understood how my work contributed to the mission.", ""],
        ["I had opportunities to learn and grow.", ""],
      ],
    },
    { type: "heading", text: "4. Feedback and Suggestions" },
    {
      type: "fields",
      fields: [
        { label: "What did you enjoy most about working here?", lines: 2 },
        { label: "What was most frustrating or challenging?", lines: 2 },
        { label: "What could have changed your decision to leave?", lines: 2 },
        { label: "What one change would make [Organization Name] a better place to work?", lines: 2 },
        { label: "Anything that would help your successor or the team after you leave?", lines: 2 },
      ],
    },
    {
      type: "checkboxes",
      label: "Would you consider working for [Organization Name] again in the future?",
      inline: true,
      options: ["Yes", "Maybe", "No"],
    },
    {
      type: "checkboxes",
      label: "Would you recommend [Organization Name] as a place to work?",
      inline: true,
      options: ["Yes", "Maybe", "No"],
    },
    { type: "heading", text: "5. Departure Checklist (interviewer)" },
    {
      type: "checkboxes",
      options: [
        "Organization property and equipment returned",
        "System and building access scheduled to end",
        "Final pay and benefits information provided",
        "Forwarding address and contact details confirmed",
        "Reminder given about continuing confidentiality obligations",
      ],
    },
    {
      type: "fields",
      fields: [{ label: "Interviewer notes (themes, follow-up actions)", lines: 3 }],
    },
  ],
};

export default form;
