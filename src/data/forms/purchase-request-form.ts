import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "purchase-request-form",
  title: "Purchase Request Form",
  description:
    "Get approval before buying goods or services so spending stays within budget and policy.",
  whenToUse:
    "Use this form before placing an order or signing up for a service with organizational funds, especially for anything above your petty cash limit. It documents what is being bought, from whom, why, and which budget line or grant will pay for it. Collect quotes when your policy requires them and route the form to the approvers listed for the purchase amount. Finance staff can then match the approved request to the invoice when paying.",
  category: "finance",
  tags: ["Approvals", "Expenses", "Budgeting", "Recordkeeping", "Policies & Compliance", "Signature Required"],
  audience: ["Staff", "Administrators", "Board"],
  keywords: [
    "purchase order", "PO", "purchase approval", "buy", "order supplies", "procurement",
    "vendor", "quotes", "bids", "spending approval", "requisition", "equipment purchase",
    "invoice", "budget approval",
  ],
  purpose:
    "To request and document approval for purchases made with [Organization Name] funds in line with its purchasing and approval policies.",
  body: [
    { type: "heading", text: "1. Requester" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Name" },
        { label: "Department or program" },
        { label: "Date of request" },
        { label: "Date needed by" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "heading", text: "2. Vendor" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Vendor name" },
        { label: "Contact person" },
        { label: "Phone / email" },
        { label: "Website or quote reference" },
      ],
    },
    { type: "fields", fields: [{ label: "Vendor address" }] },
    {
      type: "checkboxes",
      label: "Vendor status",
      inline: true,
      options: ["Existing vendor", "New vendor (W-9 requested)"],
    },
    { type: "heading", text: "3. Items or Services Requested" },
    {
      type: "table",
      columns: ["Qty", "Item / service description", "Unit price ($)", "Total ($)"],
      widths: [1, 6, 2, 2],
      rows: [
        ...Array.from({ length: 6 }, () => ["", "", "", ""]),
        ["", "Shipping / delivery", "", ""],
        ["", "Tax (if applicable)", "", ""],
        ["", "GRAND TOTAL", "", ""],
      ],
    },
    { type: "heading", text: "4. Funding Source" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Budget line / account code" },
        { label: "Grant name and code (if grant-funded)" },
      ],
    },
    {
      type: "checkboxes",
      inline: true,
      options: ["Funds are available in this budget line", "This cost is allowable under the grant"],
    },
    { type: "fields", fields: [{ label: "Justification: why is this purchase needed?", lines: 3 }] },
    { type: "heading", text: "5. Competitive Quotes" },
    {
      type: "checkboxes",
      options: [
        "Not required (under [$ amount])",
        "Quotes obtained and attached (list below)",
        "Sole source: only one vendor can provide this (explain in justification)",
        "Cooperative or pre-negotiated pricing used",
      ],
    },
    {
      type: "table",
      columns: ["Vendor", "Quote amount ($)", "Notes"],
      widths: [4, 2, 5],
      rows: 3,
    },
    { type: "heading", text: "6. Approval Thresholds" },
    {
      type: "list",
      items: [
        "Up to [$ amount]: supervisor or program director approval.",
        "[$ amount] to [$ amount]: executive director approval and [number] written quotes.",
        "Over [$ amount]: executive director and board treasurer (or board) approval.",
      ],
    },
    {
      type: "paragraph",
      text: "Purchases may not be split into smaller orders to avoid these thresholds. No order should be placed until all required approvals are signed.",
    },
    { type: "signatures", signers: ["Requester", "Supervisor / budget manager", "Executive director (if required)", "Treasurer / board (if required)"] },
    { type: "heading", text: "7. Finance Use Only" },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "PO #" },
        { label: "Date ordered" },
        { label: "Invoice #" },
        { label: "Amount paid", hint: "($)" },
        { label: "Date paid" },
        { label: "Processed by" },
      ],
    },
  ],
};

export default form;
