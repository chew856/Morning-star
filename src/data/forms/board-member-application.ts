import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "board-member-application",
  title: "Board Member Application",
  description:
    "Collect background, skills, interests and commitments from people interested in joining your board.",
  whenToUse:
    "Use this application when recruiting new board members, whether candidates were referred by current directors or responded to an open call. It helps your nominating or governance committee compare candidates fairly, spot skill gaps on the board, and be upfront about the time and giving expectations of service. Share it along with your mission statement and a board job description, then follow up with an interview. Keep completed applications confidential and limit access to those involved in the nominating process.",
  category: "governance",
  tags: ["People & Workers", "Ethics", "Policies & Compliance", "Confidentiality", "Signature Required"],
  audience: ["Board", "Administrators"],
  keywords: [
    "board recruitment", "recruit board members", "new directors", "trustee", "nominating",
    "board application", "join the board", "board of directors", "nominating committee",
    "governance committee", "board candidate", "board seat", "director application",
    "give get", "board service",
  ],
  purpose:
    "To learn about candidates interested in serving on the Board of Directors of [Organization Name] and to support a fair, well-informed nominating process.",
  body: [
    { type: "heading", text: "1. Contact Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Full name" },
        { label: "Preferred name / pronouns (optional)" },
        { label: "Phone" },
        { label: "Email" },
        { label: "Employer / organization" },
        { label: "Title / occupation" },
      ],
    },
    { type: "fields", fields: [{ label: "Mailing address" }] },
    {
      type: "fields",
      fields: [{ label: "How did you learn about this opportunity? Who referred you (if anyone)?" }],
    },
    { type: "heading", text: "2. Interest in Serving" },
    {
      type: "fields",
      fields: [
        { label: "Why do you want to serve on our board? What connects you to our mission?", lines: 4 },
        { label: "Current or past board, volunteer or community involvement", lines: 3 },
      ],
    },
    { type: "heading", text: "3. Skills and Expertise" },
    {
      type: "checkboxes",
      label: "Check the areas where you bring experience",
      inline: true,
      options: [
        "Finance / accounting",
        "Legal",
        "Fundraising / development",
        "Marketing / communications",
        "Human resources",
        "Strategic planning",
        "Technology",
        "Real estate / facilities",
        "Program or subject expertise",
        "Nonprofit management",
        "Community connections",
        "Lived experience with our mission",
        "Event planning",
        "Other: ____________",
      ],
    },
    { type: "heading", text: "4. Committee Interests" },
    {
      type: "checkboxes",
      inline: true,
      options: [
        "Executive",
        "Finance / audit",
        "Fundraising / development",
        "Governance / nominating",
        "Program",
        "Marketing / outreach",
        "Events",
        "Not sure yet",
      ],
    },
    { type: "heading", text: "5. Commitments" },
    {
      type: "list",
      items: [
        "Terms are [number] years, with a limit of [number] consecutive terms.",
        "Board meetings are held [frequency, e.g., every other month] and last about [number] hours; members are expected to attend at least [number]% of meetings.",
        "Each member serves on at least one committee, about [number] hours per month.",
        "Give/get: each member is asked to make a personally meaningful annual gift and/or help raise at least [$ amount] each year.",
      ],
    },
    {
      type: "checkboxes",
      options: [
        "I have read the board job description and understand the time commitment.",
        "I understand and am prepared to meet the giving / fundraising expectation.",
      ],
    },
    { type: "heading", text: "6. Potential Conflicts of Interest" },
    {
      type: "checkboxes",
      label: "Do you, a family member or a business you are connected with have any financial or business relationship with [Organization Name] (e.g., vendor, contractor, employee, grant recipient)?",
      inline: true,
      options: ["No", "Yes (describe below)"],
    },
    { type: "fields", fields: [{ label: "Description", lines: 2 }] },
    {
      type: "note",
      text: "If elected, you will be asked to sign the board's conflict of interest policy and an annual disclosure statement.",
    },
    { type: "heading", text: "7. References" },
    {
      type: "table",
      columns: ["Name", "Relationship to you", "Phone / email"],
      widths: [3, 3, 3],
      rows: 2,
    },
    { type: "heading", text: "8. Signature" },
    {
      type: "paragraph",
      text: "I certify that the information in this application is accurate. I authorize [Organization Name] to contact my references, and I understand that submitting this application does not guarantee nomination or election to the board.",
    },
    { type: "signatures", signers: ["Applicant"] },
    {
      type: "note",
      text: "Committee use: Date received ________  Interviewed by ________  Recommendation ________",
    },
  ],
};

export default form;
