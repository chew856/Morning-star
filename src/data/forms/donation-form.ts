import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "donation-form",
  title: "Donation Form",
  description:
    "A simple printable form for donors to give a one-time or monthly gift, make a tribute gift and request a matching gift.",
  whenToUse:
    "Include this form in mail appeals, newsletters and event packets, or keep copies at your front desk and fundraising tables. It captures everything you need to process a gift, thank the donor properly and send an acknowledgment, including tribute details and matching gift information. For security, the form does not collect card numbers; it points card donors to your secure online page or phone line instead. Enter gifts in your donor records promptly and shred any paper that is no longer needed.",
  category: "fundraising",
  tags: ["Funding", "Donor Relations", "Tax Receipts", "Events", "Recordkeeping"],
  audience: ["Donors"],
  keywords: [
    "donate", "donation", "give", "gift", "contribution", "pledge card", "reply card",
    "remit envelope", "monthly giving", "recurring gift", "in honor of", "in memory of",
    "tribute gift", "memorial gift", "matching gift", "tax deductible", "check donation",
    "fundraiser",
  ],
  purpose:
    "Thank you for supporting [Organization Name]! Your gift helps us [briefly describe your mission or a specific program].",
  body: [
    { type: "heading", text: "1. Donor Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Name(s)" },
        { label: "Organization / company (if applicable)" },
      ],
    },
    { type: "fields", fields: [{ label: "Street address" }] },
    {
      type: "fields",
      columns: 3,
      fields: [{ label: "City" }, { label: "State" }, { label: "ZIP" }],
    },
    {
      type: "fields",
      columns: 2,
      fields: [{ label: "Phone" }, { label: "Email" }],
    },
    { type: "heading", text: "2. Your Gift" },
    {
      type: "checkboxes",
      label: "Gift amount",
      inline: true,
      options: ["$25", "$50", "$100", "$250", "Other: $________"],
    },
    {
      type: "checkboxes",
      label: "Frequency",
      inline: true,
      options: ["One-time gift", "Monthly gift"],
    },
    {
      type: "fields",
      columns: 1,
      fields: [{ label: "Please direct my gift to (optional)", hint: "(e.g., where needed most, a specific program)" }],
    },
    { type: "heading", text: "3. Payment Method" },
    {
      type: "checkboxes",
      options: [
        "Check enclosed, payable to [Organization Name]   Check number: ________",
        "I will give by card: card payments are processed securely online at [Donation URL] or by phone at [Phone].",
        "Please contact me about giving stock, a donor-advised fund grant or a gift from my IRA.",
      ],
    },
    {
      type: "note",
      text: "For your security, please do not write credit card numbers on this form.",
    },
    { type: "heading", text: "4. Tribute Gift (optional)" },
    {
      type: "checkboxes",
      inline: true,
      options: ["In honor of", "In memory of"],
    },
    {
      type: "fields",
      fields: [
        { label: "Name of person being honored or remembered" },
        { label: "Please notify (name and mailing address)", lines: 2 },
      ],
    },
    { type: "heading", text: "5. Recognition and Matching Gifts" },
    {
      type: "checkboxes",
      options: [
        "Please list my name as: ______________________________",
        "Please keep my gift anonymous in all public listings.",
        "My employer will match my gift. Company name: ______________________________ (form enclosed / will submit online)",
      ],
    },
    { type: "heading", text: "6. Tax Information" },
    {
      type: "paragraph",
      text: "[Organization Name] is a tax-exempt organization under Section 501(c)(3) of the Internal Revenue Code (EIN [EIN]). Contributions are tax-deductible to the extent allowed by law. No goods or services are provided in exchange for your gift unless otherwise stated in your acknowledgment letter. Please consult your tax advisor about your specific situation.",
    },
    {
      type: "paragraph",
      text: "Please return this form with your gift to: [Organization Name], [Mailing Address]. Questions? Contact [Contact Name] at [Phone] or [Email].",
    },
    {
      type: "note",
      text: "Office use: Date received ________  Amount ________  Check # ________  Entered by ________  Acknowledged ________",
    },
  ],
};

export default form;
