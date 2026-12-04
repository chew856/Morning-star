import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "pledge-commitment-form",
  title: "Pledge Commitment Form",
  description:
    "Record a donor's promise to give a set amount over time, with a payment schedule, recognition preferences and signature.",
  whenToUse:
    "Use this form when a donor commits to a gift that will be paid over several months or years, such as a capital campaign pledge, a multi-year program commitment or a major gift made in installments. It confirms the total amount, payment dates and method so both sides share the same expectations, and gives your finance team what it needs to send reminders and record the pledge. Choose whether your pledges are non-binding statements of intent or binding commitments, and delete the option that does not apply before sharing. Keep the signed original with the donor's file and send the donor a copy.",
  category: "fundraising",
  tags: ["Funding", "Donor Relations", "Recordkeeping", "Signature Required"],
  audience: ["Donors", "Administrators"],
  keywords: [
    "pledge", "pledge card", "commitment", "promise to give", "multi-year gift",
    "installments", "capital campaign", "major gift", "payment schedule", "pledge agreement",
    "donor commitment", "recurring pledge", "naming recognition", "gift agreement",
  ],
  purpose:
    "To confirm the donor's pledge to [Organization Name], including the total amount, payment schedule and how the donor wishes to be recognized.",
  body: [
    { type: "heading", text: "1. Donor Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Donor name(s)" },
        { label: "Organization / company (if applicable)" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "fields", fields: [{ label: "Mailing address" }] },
    { type: "heading", text: "2. Pledge Details" },
    {
      type: "paragraph",
      text: "In support of [Organization Name] and its [Campaign / Program Name], I/we pledge a total gift of:",
    },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Total pledge amount", hint: "($)" },
        { label: "First payment date" },
        { label: "Final payment date" },
      ],
    },
    {
      type: "checkboxes",
      label: "Payment frequency",
      inline: true,
      options: ["One lump sum", "Monthly", "Quarterly", "Annually", "Other: ________"],
    },
    {
      type: "fields",
      fields: [{ label: "Designation (optional)", hint: "(e.g., unrestricted, building fund, a named program)" }],
    },
    { type: "heading", text: "3. Payment Schedule" },
    {
      type: "table",
      columns: ["Payment #", "Due date", "Amount", "Office use: date received"],
      widths: [1, 2, 2, 3],
      rows: [
        ["1", "", "", ""],
        ["2", "", "", ""],
        ["3", "", "", ""],
        ["4", "", "", ""],
        ["5", "", "", ""],
        ["6", "", "", ""],
      ],
    },
    { type: "heading", text: "4. Payment Method" },
    {
      type: "checkboxes",
      options: [
        "Check, payable to [Organization Name]",
        "Card or bank transfer, processed securely online at [Donation URL] or by phone at [Phone]",
        "Gift of stock or securities (please contact us for transfer instructions)",
        "Donor-advised fund or IRA distribution",
        "Please send me payment reminders before each due date",
      ],
    },
    { type: "heading", text: "5. Recognition" },
    {
      type: "checkboxes",
      options: [
        "Please recognize my/our gift as: ______________________________",
        "Please keep my/our gift anonymous.",
        "My employer will match my gift. Company name: ______________________________",
      ],
    },
    { type: "heading", text: "6. Terms" },
    { type: "note", text: "[Organization Name]: keep the option that matches your policy and delete the other before use." },
    {
      type: "paragraph",
      text: "[Option A: Non-binding] This pledge is a statement of my/our intent to give. I/we understand that circumstances may change and that I/we may adjust or cancel this pledge by notifying [Organization Name] in writing.",
    },
    {
      type: "paragraph",
      text: "[Option B: Binding] This pledge is a binding commitment, made in recognition of [Organization Name]'s reliance on it to plan and fund its work. If I/we are unable to complete the pledge, I/we will notify [Organization Name] promptly to discuss a revised schedule.",
    },
    {
      type: "paragraph",
      text: "[Organization Name] is a 501(c)(3) tax-exempt organization (EIN [EIN]). Gifts are tax-deductible to the extent allowed by law in the year each payment is made. A written acknowledgment will be sent for each payment received. Please consult your tax advisor about your situation.",
    },
    { type: "signatures", signers: ["Donor", "Additional donor (if applicable)", "Accepted for [Organization Name]"] },
  ],
};

export default form;
