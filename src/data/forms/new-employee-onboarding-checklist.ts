import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "new-employee-onboarding-checklist",
  title: "New Employee Onboarding Checklist",
  description:
    "Track every onboarding task for a new hire, from before day one through the first 90 days.",
  whenToUse:
    "Start this checklist as soon as a candidate accepts your offer, and keep it with the new employee's file until the 90-day check-in is complete. It makes sure paperwork, equipment, introductions and training happen on time, and that nothing falls through the cracks when several people share the work. Assign an owner and target date to each task, and add or remove items to fit the role. Reviewing the completed checklist with the employee is also a good way to ask what would have made their start easier.",
  category: "staff-hr",
  tags: ["People & Workers", "Onboarding", "Hiring", "Recordkeeping", "Signature Required"],
  audience: ["Staff", "Administrators"],
  keywords: [
    "onboarding", "new hire", "new employee", "orientation", "first day", "first week",
    "welcome", "start date", "training", "induction", "checklist", "new staff",
    "90 days", "probation", "getting started", "paperwork",
  ],
  purpose:
    "To plan and record the steps that welcome a new employee to [Organization Name] and prepare them to succeed in their role.",
  body: [
    { type: "heading", text: "Employee Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Employee name" },
        { label: "Position title" },
        { label: "Supervisor" },
        { label: "Start date" },
        { label: "Onboarding buddy / mentor" },
        { label: "Department / program" },
      ],
    },
    {
      type: "note",
      text: "Write the person responsible in the Owner column, the target or completed date in the Date column, and check the box when done. Add role-specific tasks in the blank rows.",
    },
    { type: "heading", text: "1. Before Day One" },
    {
      type: "table",
      columns: ["Done", "Task", "Owner", "Date"],
      widths: [1, 6, 2, 2],
      rows: [
        ["", "Send signed offer letter and welcome email with first-day details", "", ""],
        ["", "Prepare new-hire paperwork (tax forms, employment eligibility, direct deposit, emergency contact)", "", ""],
        ["", "Complete any reference or background checks required for the role", "", ""],
        ["", "Set up workspace, keys or access cards, and equipment", "", ""],
        ["", "Create email, phone, software and shared-drive accounts", "", ""],
        ["", "Plan first-week schedule and assign an onboarding buddy", "", ""],
        ["", "Announce the new hire to staff and relevant volunteers", "", ""],
        ["", "", "", ""],
      ],
    },
    { type: "heading", text: "2. First Day" },
    {
      type: "table",
      columns: ["Done", "Task", "Owner", "Date"],
      widths: [1, 6, 2, 2],
      rows: [
        ["", "Greet employee, give building tour (exits, restrooms, kitchen, first aid kit)", "", ""],
        ["", "Collect completed new-hire paperwork and verify identity documents", "", ""],
        ["", "Introduce supervisor, team members and onboarding buddy", "", ""],
        ["", "Review job description, work hours, breaks and timekeeping", "", ""],
        ["", "Issue equipment, keys and log-ins; confirm everything works", "", ""],
        ["", "Sign confidentiality agreement and policy acknowledgments", "", ""],
        ["", "", "", ""],
      ],
    },
    { type: "heading", text: "3. First Week" },
    {
      type: "table",
      columns: ["Done", "Task", "Owner", "Date"],
      widths: [1, 6, 2, 2],
      rows: [
        ["", "Review employee handbook and key policies (safety, conduct, leave, technology)", "", ""],
        ["", "Share mission, history, programs and organization chart", "", ""],
        ["", "Complete required safety, emergency and any mandated training", "", ""],
        ["", "Meet key colleagues, partners or volunteers they will work with", "", ""],
        ["", "Agree on first assignments and 30/60/90-day goals with supervisor", "", ""],
        ["", "End-of-week check-in: questions, concerns, what is going well", "", ""],
        ["", "", "", ""],
      ],
    },
    { type: "heading", text: "4. First 90 Days" },
    {
      type: "table",
      columns: ["Done", "Task", "Owner", "Date"],
      widths: [1, 6, 2, 2],
      rows: [
        ["", "30-day check-in with supervisor", "", ""],
        ["", "Confirm benefits enrollment is complete (if eligible)", "", ""],
        ["", "Complete role-specific training and shadowing", "", ""],
        ["", "60-day check-in: progress on goals, support needed", "", ""],
        ["", "90-day review and end of introductory period (if applicable)", "", ""],
        ["", "Ask employee for feedback on the onboarding experience", "", ""],
        ["", "", "", ""],
      ],
    },
    { type: "heading", text: "Notes" },
    { type: "fields", fields: [{ label: "Notes, follow-up items or feedback", lines: 3 }] },
    { type: "heading", text: "Completion" },
    {
      type: "paragraph",
      text: "We confirm that the onboarding steps above have been completed or addressed, and that the employee has received the information and training needed to begin their role.",
    },
    { type: "signatures", signers: ["Employee", "Supervisor"] },
  ],
};

export default form;
