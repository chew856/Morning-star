import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "employee-termination-letter",
  title: "Employee Termination Letter",
  description:
    "Confirm in writing that employment is ending, with clear information on final pay, benefits, property return and next steps.",
  whenToUse:
    "Use this letter to confirm, in writing, the end of an employee's employment after the decision has been made and communicated in a private meeting. It gives the departing employee one clear record of their last day, final pay, benefits, property to return and ongoing obligations. Keep the tone factual and respectful, and do not include detailed reasons unless your policy or counsel advises it. Because termination rules vary by state, check the timing of final pay and any required notices under applicable law, and consider seeking legal advice for sensitive situations.",
  category: "staff-hr",
  tags: ["People & Workers", "Offboarding", "Confidentiality", "Recordkeeping", "Signature Required"],
  audience: ["Staff", "Administrators"],
  keywords: [
    "termination", "terminate", "fire", "firing", "dismissal", "let go", "layoff",
    "separation", "end of employment", "final paycheck", "last day", "position eliminated",
    "benefits continuation", "COBRA", "return property", "offboarding",
  ],
  purpose:
    "To confirm the end of an employee's employment with [Organization Name] and explain final pay, benefits, return of property and continuing obligations.",
  body: [
    {
      type: "paragraph",
      text: "[Organization Name] | [Street Address], [City, State ZIP] | [Phone] | [Email]",
    },
    { type: "paragraph", text: "[Date]" },
    {
      type: "paragraph",
      text: "[Employee Full Name], [Employee Street Address], [City, State ZIP]",
    },
    { type: "paragraph", text: "Delivered by: [In person / Mail / Email]" },
    { type: "paragraph", text: "Dear [Employee Name]," },
    {
      type: "paragraph",
      text: "This letter confirms our conversation on [Date of Meeting] that your employment with [Organization Name] as [Position Title] will end effective [Effective Date of Termination]. [Optional: This decision is due to [brief, factual reason, e.g., elimination of the position due to loss of program funding].]",
    },
    { type: "heading", text: "Final Pay" },
    {
      type: "paragraph",
      text: "You will receive your final paycheck, including wages earned through your last day [and any accrued, unused paid time off that is payable under our policy or applicable law], on [Final Pay Date] by [direct deposit / check / other method]. [If applicable: You will also receive [severance amount or description] as described in the separate agreement provided with this letter.]",
    },
    { type: "heading", text: "Benefits" },
    {
      type: "paragraph",
      text: "Your [health / dental / vision] coverage will end on [Coverage End Date]. You may be eligible to continue group health coverage at your own expense under [COBRA or applicable state continuation program]; information and election forms will be sent separately by [Plan Administrator] to your address on file. Information about any retirement plan account will come from [Plan Provider]. Other benefits, such as [list], end on your last day unless stated otherwise.",
    },
    { type: "heading", text: "Return of Property" },
    {
      type: "paragraph",
      text: "Please return all [Organization Name] property by [Return Date], including the items checked below and any documents, files or data in any form. Contact [Contact Name] at [Phone / Email] to arrange return.",
    },
    {
      type: "checkboxes",
      inline: true,
      options: [
        "Keys / access cards",
        "Laptop / computer",
        "Mobile phone",
        "ID badge",
        "Credit / purchasing card",
        "Files and documents",
        "Other: ____________",
      ],
    },
    {
      type: "paragraph",
      text: "Your access to [Organization Name]'s email, systems and accounts will end on [Date]. Please do not delete organization records before returning equipment.",
    },
    { type: "heading", text: "Confidentiality" },
    {
      type: "paragraph",
      text: "As a reminder, your obligation to protect confidential information about [Organization Name], its participants, donors, volunteers and staff continues after your employment ends, as described in the confidentiality agreement you signed on [Date of Agreement]. Please do not keep, share or use any confidential information.",
    },
    { type: "heading", text: "Next Steps" },
    {
      type: "paragraph",
      text: "Please confirm your current mailing address so that tax forms and benefits information reach you. If you have questions about this letter, your final pay or your benefits, contact [Contact Name, Title] at [Phone / Email]. We thank you for your contributions to [Organization Name] and wish you well.",
    },
    { type: "paragraph", text: "Sincerely," },
    { type: "paragraph", text: "[Name of Authorized Representative], [Title], [Organization Name]" },
    { type: "heading", text: "Acknowledgment of Receipt" },
    {
      type: "paragraph",
      text: "I acknowledge that I have received a copy of this letter. My signature confirms receipt only and does not mean that I agree with its contents.",
    },
    { type: "fields", fields: [{ label: "Forwarding mailing address" }] },
    { type: "signatures", signers: ["Employee", "Authorized representative of [Organization Name]"] },
    {
      type: "note",
      text: "If the employee declines to sign, note the date and method of delivery here and initial: ________________",
    },
  ],
};

export default form;
