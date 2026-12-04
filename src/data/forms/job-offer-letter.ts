import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "job-offer-letter",
  title: "Job Offer Letter",
  description:
    "Make a clear written job offer covering position, start date, pay, schedule and conditions, with a signed acceptance.",
  whenToUse:
    "Send this letter after you have verbally offered a position to your chosen candidate and before their first day. Putting the offer in writing confirms the job title, start date, pay, schedule, benefits and any conditions, so there are no surprises for either side. Replace every bracketed placeholder, delete anything that does not apply, and have a second person check the pay and dates before sending. Ask the candidate to sign and return the acceptance section by the deadline, and file the signed copy in their personnel record.",
  category: "staff-hr",
  tags: ["People & Workers", "Hiring", "Onboarding", "Approvals", "Signature Required"],
  audience: ["Job Applicants", "Staff", "Administrators"],
  keywords: [
    "offer letter", "job offer", "hire", "hiring", "new hire", "employment offer",
    "salary", "pay", "start date", "accept offer", "acceptance", "new staff",
    "welcome letter", "position offer", "employment letter",
  ],
  purpose:
    "To confirm in writing the terms of [Organization Name]'s offer of employment and to record the candidate's acceptance.",
  body: [
    {
      type: "paragraph",
      text: "[Organization Name] | [Street Address], [City, State ZIP] | [Phone] | [Email] | [Website]",
    },
    { type: "paragraph", text: "[Date]" },
    {
      type: "paragraph",
      text: "[Candidate Full Name], [Candidate Street Address], [City, State ZIP]",
    },
    { type: "paragraph", text: "Dear [Candidate First Name]," },
    {
      type: "paragraph",
      text: "On behalf of [Organization Name], I am delighted to offer you the position of [Position Title] in our [Department / Program] team. We were impressed by your experience and your commitment to [brief description of mission], and we look forward to welcoming you.",
    },
    { type: "heading", text: "Terms of the Offer" },
    {
      type: "list",
      items: [
        "Position: [Position Title], reporting to [Supervisor Name], [Supervisor Title].",
        "Start date: [Start Date]. Please report to [Location] at [Time] on your first day.",
        "Employment status: [Full-time / Part-time / Temporary], [Exempt / Non-exempt], with a regular schedule of [Hours per Week] hours per week, generally [Days and Hours].",
        "Compensation: [$ Amount] per [hour / year], paid [weekly / biweekly / semi-monthly], less applicable taxes and withholdings.",
        "Benefits: You will be eligible for [list benefits, e.g., health insurance, retirement plan, paid time off] according to the terms of each plan and our personnel policies, beginning [Eligibility Date].",
        "Introductory period: Your first [Number] days will be an introductory period during which you and your supervisor will review how the role is going.",
        "Work location: [On site at Address / Remote / Hybrid].",
      ],
    },
    { type: "heading", text: "Conditions of Employment" },
    {
      type: "paragraph",
      text: "This offer is contingent on [list any conditions, e.g., satisfactory reference checks, a background check completed with your consent, proof of required licenses], and on your completing the required employment eligibility verification on or before your first day. You will also be asked to sign our confidentiality agreement and acknowledge our personnel policies.",
    },
    {
      type: "paragraph",
      text: "Your employment with [Organization Name] is at will, in accordance with applicable law, meaning that either you or [Organization Name] may end the employment relationship at any time, with or without cause or notice. This letter is not a contract for any specific length of employment, and it replaces any earlier discussions about the terms of this position.",
    },
    {
      type: "paragraph",
      text: "To accept, please sign and return this letter by [Response Deadline]. If you have any questions, contact me at [Phone] or [Email]. We are excited about the work ahead and hope you will join us.",
    },
    { type: "paragraph", text: "Sincerely," },
    { type: "paragraph", text: "[Name of Authorized Representative], [Title], [Organization Name]" },
    { type: "heading", text: "Acceptance of Offer" },
    {
      type: "paragraph",
      text: "I accept the offer of employment described above. I have read and understand the terms and conditions in this letter, and I confirm that I will begin work on the start date stated, or on this alternative date agreed with [Organization Name]: ____________.",
    },
    { type: "signatures", signers: ["Candidate", "Authorized representative of [Organization Name]"] },
  ],
};

export default form;
