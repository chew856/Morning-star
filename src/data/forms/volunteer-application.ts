import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "volunteer-application",
  title: "Volunteer Application",
  description:
    "Learn about prospective volunteers' interests, skills, availability and references so you can place them well.",
  whenToUse:
    "Ask everyone who wants to volunteer on a regular or ongoing basis to complete this application before their first shift. It helps you match people to roles they will enjoy, plan schedules, and screen appropriately for roles involving children, vulnerable adults, money or confidential information. For one-time event helpers, a shorter sign-up may be enough. Follow up promptly with a thank-you and next steps, and keep completed applications secure, since they contain personal information.",
  category: "volunteers",
  tags: ["People & Workers", "Registration", "Onboarding", "Consent", "Signature Required"],
  audience: ["Volunteers", "Administrators"],
  keywords: [
    "volunteer", "volunteering", "volunteer sign up", "volunteer registration", "apply to volunteer",
    "help out", "give time", "community service", "service hours", "recruit volunteers",
    "volunteer interest", "background check", "references", "availability", "skills",
  ],
  purpose:
    "To learn about your interests, skills and availability so that [Organization Name] can find a volunteer role that is a good fit for you and for our mission.",
  body: [
    { type: "heading", text: "1. Contact Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Full name" },
        { label: "Preferred name" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "fields", fields: [{ label: "Mailing address", hint: "(street, city, state, ZIP)" }] },
    {
      type: "checkboxes",
      label: "Are you 18 or older?",
      inline: true,
      options: ["Yes", "No (a parent or guardian must also sign below)"],
    },
    {
      type: "checkboxes",
      label: "Preferred way to contact you",
      inline: true,
      options: ["Phone", "Text", "Email"],
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Emergency contact name and relationship" },
        { label: "Emergency contact phone" },
      ],
    },
    { type: "heading", text: "2. Availability" },
    {
      type: "table",
      columns: ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      widths: [2, 1, 1, 1, 1, 1, 1, 1],
      rows: [
        ["Morning", "", "", "", "", "", "", ""],
        ["Afternoon", "", "", "", "", "", "", ""],
        ["Evening", "", "", "", "", "", "", ""],
      ],
    },
    {
      type: "checkboxes",
      label: "How often would you like to volunteer?",
      inline: true,
      options: ["Weekly", "Twice a month", "Monthly", "Special events only", "Flexible"],
    },
    { type: "fields", columns: 2, fields: [{ label: "Date you can start" }, { label: "Hours per month you can give" }] },
    { type: "heading", text: "3. Interests" },
    {
      type: "checkboxes",
      label: "Areas you are interested in (check all that apply)",
      inline: true,
      options: [
        "Direct program support",
        "Tutoring / mentoring",
        "Working with youth",
        "Working with seniors",
        "Events",
        "Fundraising",
        "Office / administrative",
        "Marketing / social media",
        "Facilities / grounds",
        "Driving / delivery",
        "Board or committee",
        "Other: ____________",
      ],
    },
    { type: "fields", fields: [{ label: "Why would you like to volunteer with [Organization Name]?", lines: 3 }] },
    { type: "heading", text: "4. Skills and Experience" },
    {
      type: "fields",
      fields: [
        { label: "Skills, training or professional experience you would like to share", lines: 2 },
        { label: "Previous volunteer experience", lines: 2 },
        { label: "Languages spoken" },
        { label: "Certifications (e.g., first aid / CPR, driver's license, food handler)" },
      ],
    },
    {
      type: "fields",
      fields: [{ label: "Is there anything we should know to support you in your volunteer role (e.g., accommodations)?", lines: 2 }],
    },
    { type: "heading", text: "5. References" },
    {
      type: "note",
      text: "Please list two people, not related to you, who can speak about your character or reliability.",
    },
    {
      type: "table",
      columns: ["Name", "Relationship", "Phone", "Email"],
      widths: [3, 2, 2, 3],
      rows: 2,
    },
    { type: "heading", text: "6. Screening and Consent" },
    {
      type: "paragraph",
      text: "Some volunteer roles, including those involving minors, vulnerable adults, money or confidential information, require a background check. Any background check will be conducted in accordance with applicable law, and the results will be kept confidential. A record does not automatically disqualify an applicant; each situation is considered individually based on the role.",
    },
    {
      type: "checkboxes",
      options: [
        "I consent to a background check if required for the volunteer role I am placed in, and I will complete any separate authorization form needed.",
        "I consent to [Organization Name] contacting the references listed above.",
      ],
    },
    { type: "heading", text: "7. Applicant Statement" },
    {
      type: "paragraph",
      text: "The information I have provided is true and complete to the best of my knowledge. I understand that volunteering is unpaid and that I am not an employee of [Organization Name]. I understand that [Organization Name] may decline my application or change my volunteer assignment, and that I may stop volunteering at any time. If accepted, I agree to follow [Organization Name]'s policies and volunteer code of conduct.",
    },
    { type: "signatures", signers: ["Volunteer applicant", "Parent / guardian (if applicant is under 18)"] },
    {
      type: "note",
      text: "Office use: Date received ________  Interviewed by ________  Background check: Not required / Cleared on ________  Placement ________",
    },
  ],
};

export default form;
