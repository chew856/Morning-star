import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "in-kind-donation-receipt",
  title: "In-Kind Donation Receipt",
  description:
    "Acknowledge donated goods with a written receipt that describes the items without assigning them a value.",
  whenToUse:
    "Give this receipt to anyone who donates goods rather than money, such as food, clothing, furniture, equipment, supplies, auction items or gift cards. Describe the items clearly, complete the receipt at the time of drop-off when possible, and give the donor a copy while keeping one for your records. Your organization should not state a dollar value for donated items; the donor is responsible for determining the value for their own tax purposes. For donated services or volunteer time, use a separate acknowledgment, since those are generally not deductible in the same way.",
  category: "fundraising",
  tags: ["Funding", "Tax Receipts", "Donor Relations", "Recordkeeping", "Signature Required"],
  audience: ["Donors", "Administrators", "Staff"],
  keywords: [
    "in-kind", "in kind", "goods donation", "donated items", "non-cash gift",
    "donation receipt", "tax receipt", "acknowledgment letter", "clothing donation",
    "food donation", "furniture", "equipment donation", "auction items", "supplies",
    "gift in kind", "donated goods",
  ],
  purpose:
    "To acknowledge, with thanks, the non-cash contribution described below to [Organization Name], and to provide the donor with a written record of the gift.",
  body: [
    { type: "heading", text: "1. Organization Information" },
    {
      type: "paragraph",
      text: "[Organization Name], [Address], [Phone], [Email]. Federal Employer Identification Number (EIN): [EIN].",
    },
    { type: "heading", text: "2. Donor Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Donor name / business" },
        { label: "Contact person (if business)" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "fields", fields: [{ label: "Mailing address" }] },
    {
      type: "fields",
      columns: 2,
      fields: [{ label: "Date received" }, { label: "Received at (location)" }],
    },
    { type: "heading", text: "3. Description of Donated Items" },
    { type: "note", text: "Describe each item clearly (type, brand, size, age). Condition: New, Like new, Good, Fair or Poor." },
    {
      type: "table",
      columns: ["Item description", "Quantity", "Condition", "Donor's estimated value (optional)"],
      widths: [5, 1, 2, 3],
      rows: 8,
    },
    {
      type: "fields",
      fields: [{ label: "Intended use or program (optional)", lines: 1 }],
    },
    { type: "heading", text: "4. Valuation" },
    {
      type: "paragraph",
      text: "Any value shown above was provided by the donor. [Organization Name] does not assign or confirm a value for donated goods. Determining the fair market value of the items, and any appraisal or additional tax forms that may be required, is the responsibility of the donor. Please consult your tax advisor.",
    },
    { type: "heading", text: "5. Acknowledgment" },
    {
      type: "paragraph",
      text: "[Organization Name] is a tax-exempt organization under Section 501(c)(3) of the Internal Revenue Code (EIN [EIN]). No goods or services were provided to the donor in exchange for this contribution. [If goods or services were provided, replace this sentence with a description and a good-faith estimate of their value.]",
    },
    {
      type: "paragraph",
      text: "Thank you for your generosity. Your donation helps [Organization Name] [brief description of how donated items are used]. Please keep this receipt for your records.",
    },
    { type: "signatures", signers: ["Authorized representative of [Organization Name]"] },
    {
      type: "fields",
      columns: 2,
      fields: [{ label: "Title" }, { label: "Receipt number" }],
    },
  ],
};

export default form;
