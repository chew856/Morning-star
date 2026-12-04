import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "employee-performance-review",
  title: "Employee Performance Review",
  description:
    "Rate performance, recognize accomplishments and set goals and a development plan for the next review period.",
  whenToUse:
    "Use this form for annual reviews, end-of-introductory-period reviews, or any scheduled check-in on an employee's work. Ask the employee to jot down their own accomplishments and goals beforehand, then complete the ratings and comments with specific examples before you meet. The conversation matters more than the scores, so leave room for the employee's perspective and agree on goals together. Both signatures confirm the review took place, not that the employee agrees with every rating; keep the signed form in the personnel file.",
  category: "staff-hr",
  tags: ["People & Workers", "Recordkeeping", "Reporting", "Signature Required"],
  audience: ["Staff", "Administrators"],
  keywords: [
    "performance review", "evaluation", "appraisal", "annual review", "employee evaluation",
    "feedback", "goals", "rating", "supervisor review", "check-in", "development plan",
    "professional development", "90-day review", "job performance", "staff review",
  ],
  purpose:
    "To review an employee's performance at [Organization Name], recognize strengths and accomplishments, and agree on goals and support for the coming period.",
  body: [
    { type: "heading", text: "1. Review Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Employee name" },
        { label: "Position title" },
        { label: "Supervisor / reviewer" },
        { label: "Department / program" },
        { label: "Review period", hint: "(from – to)" },
        { label: "Date of review meeting" },
      ],
    },
    {
      type: "checkboxes",
      label: "Type of review",
      inline: true,
      options: ["Annual", "End of introductory period", "Mid-year", "Other: ____________"],
    },
    { type: "heading", text: "2. Performance Ratings" },
    {
      type: "note",
      text: "Rating scale: 4 = Exceeds expectations, 3 = Meets expectations, 2 = Partially meets expectations, 1 = Does not meet expectations, N/A = Not applicable. Give a brief example for each rating.",
    },
    {
      type: "table",
      columns: ["Performance area", "Rating", "Comments and examples"],
      widths: [3, 1, 6],
      rows: [
        ["Job knowledge and skills", "", ""],
        ["Quality and accuracy of work", "", ""],
        ["Productivity and time management", "", ""],
        ["Communication", "", ""],
        ["Teamwork and collaboration", "", ""],
        ["Service to participants, donors or community", "", ""],
        ["Initiative and problem solving", "", ""],
        ["Reliability and attendance", "", ""],
        ["Commitment to mission and values", "", ""],
        ["Supervision / leadership (if applicable)", "", ""],
      ],
    },
    {
      type: "checkboxes",
      label: "Overall rating",
      inline: true,
      options: ["Exceeds expectations", "Meets expectations", "Partially meets expectations", "Does not meet expectations"],
    },
    { type: "heading", text: "3. Accomplishments and Strengths" },
    {
      type: "fields",
      fields: [
        { label: "Key accomplishments during this period", lines: 3 },
        { label: "Areas for growth or improvement", lines: 3 },
      ],
    },
    { type: "heading", text: "4. Review of Previous Goals" },
    {
      type: "table",
      columns: ["Goal from last review", "Met / Partly met / Not met", "Comments"],
      widths: [4, 2, 4],
      rows: 3,
    },
    { type: "heading", text: "5. Goals for the Next Period" },
    {
      type: "table",
      columns: ["Goal", "How success will be measured", "Target date"],
      widths: [4, 4, 2],
      rows: 4,
    },
    { type: "heading", text: "6. Professional Development Plan" },
    {
      type: "table",
      columns: ["Skill or area to develop", "Activity (training, mentoring, project)", "Support or resources needed", "Target date"],
      widths: [3, 3, 3, 2],
      rows: 3,
    },
    { type: "heading", text: "7. Employee Comments" },
    {
      type: "fields",
      fields: [
        { label: "Your view of this period, your goals, and any support you need from [Organization Name]", lines: 4 },
      ],
    },
    { type: "heading", text: "8. Signatures" },
    {
      type: "paragraph",
      text: "The employee's signature confirms that this review was discussed with them and that they received a copy. It does not necessarily mean the employee agrees with its contents. The employee may attach a written response, which will be kept with this review.",
    },
    { type: "signatures", signers: ["Employee", "Supervisor / reviewer", "Second-level reviewer (if applicable)"] },
  ],
};

export default form;
