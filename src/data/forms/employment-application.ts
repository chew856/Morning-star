import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "employment-application",
  title: "Employment Application",
  description:
    "Collect consistent, job-related information from every candidate applying for a paid position.",
  whenToUse:
    "Give this application to every candidate for a paid staff position, whether they apply online, by email or in person, so you can compare applicants fairly on the same information. It works alongside a resume but makes sure you capture work history, references and the applicant's certification in a standard format. Ask only job-related questions, and review it with the job description in hand. Store completed applications securely and keep them for the period your records policy and applicable law require, even for candidates you do not hire.",
  category: "staff-hr",
  tags: ["People & Workers", "Hiring", "Recordkeeping", "Policies & Compliance", "Signature Required"],
  audience: ["Job Applicants", "Administrators"],
  keywords: [
    "hire", "hiring", "job applicant", "job application", "apply for job", "recruit",
    "recruitment", "new staff", "candidate", "employment", "work history", "references",
    "position", "vacancy", "staff application", "job form",
  ],
  purpose:
    "To gather job-related information from applicants for employment with [Organization Name] so that every candidate is considered fairly and consistently.",
  body: [
    { type: "heading", text: "1. Position Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Position applied for" },
        { label: "Date of application" },
        { label: "Date available to start" },
        { label: "Desired pay", hint: "(hourly or annual)" },
      ],
    },
    {
      type: "checkboxes",
      label: "Type of employment sought",
      inline: true,
      options: ["Full-time", "Part-time", "Temporary / seasonal", "Any"],
    },
    {
      type: "fields",
      fields: [{ label: "How did you hear about this position?" }],
    },
    { type: "heading", text: "2. Applicant Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Full legal name" },
        { label: "Preferred name" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "fields", fields: [{ label: "Mailing address", hint: "(street, city, state, ZIP)" }] },
    {
      type: "checkboxes",
      label: "If hired, can you provide proof that you are legally authorized to work in the United States?",
      inline: true,
      options: ["Yes", "No"],
    },
    {
      type: "checkboxes",
      label: "Are you able to perform the essential functions of this position, with or without reasonable accommodation?",
      inline: true,
      options: ["Yes", "No"],
    },
    {
      type: "checkboxes",
      label: "Have you previously worked or volunteered for [Organization Name]?",
      inline: true,
      options: ["Yes — when: ____________", "No"],
    },
    { type: "heading", text: "3. Education and Training" },
    {
      type: "table",
      columns: ["School / program", "City, state", "Area of study", "Diploma, degree or certificate"],
      widths: [3, 2, 2, 3],
      rows: 3,
    },
    {
      type: "fields",
      fields: [{ label: "Licenses or certifications relevant to this position", lines: 2 }],
    },
    { type: "heading", text: "4. Employment and Volunteer History" },
    {
      type: "note",
      text: "Start with your most recent position. Relevant volunteer and unpaid experience is welcome. You may attach a resume, but please complete this section.",
    },
    {
      type: "table",
      columns: ["Organization and location", "Your title and duties", "Dates (from – to)", "Supervisor and phone", "Reason for leaving"],
      widths: [3, 3, 2, 3, 2],
      rows: 4,
    },
    {
      type: "checkboxes",
      label: "May we contact your current employer?",
      inline: true,
      options: ["Yes", "No", "Not currently employed"],
    },
    { type: "heading", text: "5. Skills and Qualifications" },
    {
      type: "fields",
      fields: [
        { label: "Skills, experience or languages that qualify you for this position", lines: 3 },
        { label: "Why are you interested in working with [Organization Name]?", lines: 3 },
      ],
    },
    { type: "heading", text: "6. Professional References" },
    {
      type: "note",
      text: "List three people, not related to you, who know your work.",
    },
    {
      type: "table",
      columns: ["Name", "Relationship", "Phone", "Email", "Years known"],
      widths: [3, 2, 2, 3, 1],
      rows: 3,
    },
    { type: "heading", text: "7. Equal Opportunity Statement" },
    {
      type: "paragraph",
      text: "[Organization Name] is an equal opportunity employer. We consider all applicants without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, veteran status or any other status protected by applicable law. If you need an accommodation during the application or interview process, please contact [Contact Name] at [Phone / Email].",
    },
    { type: "heading", text: "8. Applicant Certification and Authorization" },
    {
      type: "list",
      items: [
        "I certify that the information in this application, and in any attached resume, is true and complete to the best of my knowledge. I understand that false or misleading information or significant omissions may disqualify me or, if I am hired, may result in dismissal.",
        "I authorize [Organization Name] to contact my references and former employers and to verify the information I have provided. If this position requires a background check, I understand it will be conducted only with my separate written consent and in accordance with applicable law.",
        "I understand that this application is not a contract of employment and that, unless otherwise stated in writing, employment with [Organization Name] is at will in accordance with applicable law.",
      ],
    },
    { type: "signatures", signers: ["Applicant"] },
    {
      type: "note",
      text: "Office use: Date received ________  Interviewed by ________  Date ________  Outcome ________",
    },
  ],
};

export default form;
