import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "expense-reimbursement-request",
  title: "Expense Reimbursement Request",
  description:
    "Request repayment for approved out-of-pocket expenses and mileage incurred on the organization's behalf.",
  whenToUse:
    "Use this form whenever a staff member, volunteer or board member pays for an approved organizational expense with personal funds and needs to be paid back. It also covers business mileage driven in a personal vehicle. Attach itemized receipts, code each expense to the right account or grant, and submit within the deadline set by your policy. Supervisors and finance staff use the bottom sections to approve and record payment.",
  category: "finance",
  tags: ["Expenses", "Approvals", "Recordkeeping", "Budgeting", "Signature Required"],
  audience: ["Staff", "Volunteers", "Board", "Administrators"],
  keywords: [
    "reimbursement", "reimburse", "pay me back", "out of pocket", "receipts", "expense report",
    "mileage", "travel expenses", "per mile", "personal card", "expense claim",
    "repayment", "spent my own money", "gas",
  ],
  purpose:
    "To request reimbursement from [Organization Name] for reasonable, necessary and approved expenses paid personally while conducting organizational business.",
  body: [
    { type: "heading", text: "1. Requester Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Name" },
        { label: "Position / role" },
        { label: "Department or program" },
        { label: "Date submitted" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    {
      type: "checkboxes",
      label: "Preferred payment method",
      inline: true,
      options: ["Check", "Direct deposit", "Other: ____________"],
    },
    { type: "heading", text: "2. Expenses" },
    {
      type: "table",
      columns: ["Date", "Description / business purpose", "Category (supplies, meals, travel, etc.)", "Account / grant code", "Amount ($)"],
      widths: [2, 5, 3, 2, 2],
      rows: 8,
    },
    {
      type: "fields",
      columns: 2,
      fields: [{ label: "Expense subtotal", hint: "($)" }, { label: "Less any advance received", hint: "($)" }],
    },
    { type: "heading", text: "3. Mileage" },
    {
      type: "note",
      text: "Business miles in a personal vehicle are reimbursed at [rate] per mile. Normal commuting between home and your regular workplace is not reimbursable.",
    },
    {
      type: "table",
      columns: ["Date", "From", "To", "Business purpose", "Miles"],
      widths: [2, 3, 3, 4, 1],
      rows: 5,
    },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Total miles" },
        { label: "x Rate per mile", hint: "($)" },
        { label: "= Mileage total", hint: "($)" },
      ],
    },
    {
      type: "fields",
      fields: [{ label: "TOTAL REIMBURSEMENT REQUESTED (expenses + mileage - advances)", hint: "($)" }],
    },
    {
      type: "checkboxes",
      options: [
        "Itemized receipts are attached for all expenses",
        "A receipt is missing for one or more items (explanation attached)",
      ],
    },
    { type: "heading", text: "4. Policy Statement" },
    {
      type: "list",
      items: [
        "Expenses must be reasonable, necessary, pre-approved where required, and directly related to [Organization Name]'s work.",
        "Original itemized receipts are required for every expense of [$ amount] or more.",
        "Requests should be submitted within [number] days of the expense.",
        "Alcohol, personal items, fines and traffic tickets are not reimbursable.",
        "Expenses charged to a grant must be allowable under that grant's terms.",
      ],
    },
    {
      type: "paragraph",
      text: "I certify that the expenses listed above were incurred by me for the business of [Organization Name], have not been reimbursed by any other source, and are accurate and supported by the attached documentation.",
    },
    { type: "signatures", signers: ["Requester", "Supervisor / approver"] },
    { type: "heading", text: "5. Accounting Use Only" },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Date received" },
        { label: "Amount approved", hint: "($)" },
        { label: "Coding verified by" },
        { label: "Check # / payment ref." },
        { label: "Date paid" },
        { label: "Entered by" },
      ],
    },
  ],
};

export default form;
