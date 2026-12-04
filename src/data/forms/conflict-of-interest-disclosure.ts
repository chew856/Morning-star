import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "conflict-of-interest-disclosure",
  title: "Conflict of Interest Disclosure",
  description:
    "Annual statement for board members and key staff to disclose interests that could affect their judgment.",
  whenToUse:
    "Ask every board member, officer and key employee to complete this statement each year, when they first join, and whenever their circumstances change. It reminds people of your conflict of interest policy and gives them a simple way to disclose relationships, business interests or gifts that might influence decisions. The board chair or governance committee should review the completed forms and keep them on file. Disclosing a potential conflict is not wrongdoing; it lets the board manage the situation openly, for example by having the person step out of a related vote.",
  category: "governance",
  tags: ["Ethics", "Policies & Compliance", "Recordkeeping", "Confidentiality", "Signature Required"],
  audience: ["Board", "Staff", "Administrators"],
  keywords: [
    "conflict of interest", "COI", "annual disclosure", "disclosure statement", "board ethics",
    "related party", "duty of loyalty", "family member", "business interest", "gifts",
    "recusal", "abstain", "self-dealing", "board policy", "officers",
  ],
  purpose:
    "To help [Organization Name] identify and manage actual or potential conflicts of interest involving its directors, officers and key staff.",
  body: [
    { type: "heading", text: "1. Your Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Name" },
        { label: "Position (board role, officer or staff title)" },
        { label: "Reporting year" },
        { label: "Date" },
      ],
    },
    { type: "heading", text: "2. Policy Summary" },
    {
      type: "paragraph",
      text: "A conflict of interest exists when a person's personal, financial or family interests could influence, or appear to influence, decisions they make on behalf of [Organization Name]. Under our policy, each covered person must:",
    },
    {
      type: "list",
      items: [
        "Disclose any actual or potential conflict promptly and in writing.",
        "Not take part in discussing or voting on any matter in which they have a conflict, unless asked to answer questions.",
        "Not use their position or confidential information for personal benefit or the benefit of family or associates.",
        "Not accept gifts or favors worth more than [$ amount] from anyone doing or seeking business with the organization.",
      ],
    },
    { type: "note", text: "\"Family\" includes spouse or partner, parents, children, siblings and their spouses or partners, and members of your household." },
    { type: "heading", text: "3. Disclosure Questions" },
    {
      type: "note",
      text: "Answer each question for yourself and your family members during the past 12 months or currently.",
    },
    {
      type: "checkboxes",
      label: "a) Do you have a financial interest in, or hold a position with, any business or organization that does business with, competes with, or receives grants from [Organization Name]?",
      inline: true,
      options: ["Yes", "No"],
    },
    {
      type: "checkboxes",
      label: "b) Have you received compensation, loans or other benefits from [Organization Name] other than reimbursement of approved expenses (or salary, for staff)?",
      inline: true,
      options: ["Yes", "No"],
    },
    {
      type: "checkboxes",
      label: "c) Have you accepted gifts, entertainment or favors worth more than [$ amount] from anyone doing or seeking business with [Organization Name]?",
      inline: true,
      options: ["Yes", "No"],
    },
    {
      type: "checkboxes",
      label: "d) Do you serve on the board or staff of another organization whose interests may compete or overlap with ours?",
      inline: true,
      options: ["Yes", "No"],
    },
    {
      type: "checkboxes",
      label: "e) Is a family member employed by, or a paid contractor of, [Organization Name]?",
      inline: true,
      options: ["Yes", "No"],
    },
    {
      type: "checkboxes",
      label: "f) Are you aware of any other relationship or situation that could create a conflict or the appearance of one?",
      inline: true,
      options: ["Yes", "No"],
    },
    { type: "heading", text: "4. Disclosures" },
    {
      type: "note",
      text: "For each \"Yes\" answer, describe the interest below. Attach additional pages if needed.",
    },
    {
      type: "table",
      columns: ["Question", "Person involved (you or family member)", "Business / organization", "Nature of interest or relationship"],
      widths: [1, 3, 3, 5],
      rows: 4,
    },
    {
      type: "checkboxes",
      options: ["I have nothing to disclose at this time."],
    },
    { type: "heading", text: "5. Affirmation" },
    {
      type: "paragraph",
      text: "I affirm that I have received, read and understand the conflict of interest policy of [Organization Name], that I agree to comply with it, and that the information on this form is true and complete to the best of my knowledge. I will promptly update this disclosure if my circumstances change during the year.",
    },
    { type: "signatures", signers: ["Board member / officer / employee"] },
    {
      type: "note",
      text: "Reviewer use: Reviewed by ________  Date ________  Action taken (if any) ________",
    },
  ],
};

export default form;
