import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "petty-cash-request-log",
  title: "Petty Cash Request and Log",
  description:
    "Request small cash disbursements and keep a running, reconciled record of your petty cash fund.",
  whenToUse:
    "Use this form to manage a small cash fund kept on hand for minor purchases such as postage, snacks for a program or small supplies. The voucher at the top documents each request and receipt, and the running log shows every dollar going out and coming in. The custodian should reconcile the fund at least monthly and whenever it is replenished, with a second person reviewing the count. Keep the fund locked and limited to the amount set by your financial policies.",
  category: "finance",
  tags: ["Expenses", "Recordkeeping", "Approvals", "Budgeting", "Signature Required"],
  audience: ["Staff", "Administrators", "Volunteers"],
  keywords: [
    "petty cash", "cash box", "cash fund", "voucher", "small purchases", "cash log",
    "replenish", "reconcile", "cash on hand", "receipts", "change fund", "cash drawer",
    "postage", "snacks",
  ],
  purpose:
    "To authorize and record petty cash disbursements from [Organization Name]'s petty cash fund and to reconcile the fund regularly.",
  body: [
    { type: "heading", text: "1. Petty Cash Voucher" },
    {
      type: "note",
      text: "Complete one voucher for each disbursement. Attach the receipt and any change, and return within [number] business days.",
    },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Voucher #" },
        { label: "Date" },
        { label: "Amount requested", hint: "($)" },
      ],
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Paid to (name)" },
        { label: "Program / department" },
        { label: "Account / grant code" },
        { label: "Amount actually spent", hint: "($)" },
      ],
    },
    { type: "fields", fields: [{ label: "Purpose of purchase", lines: 2 }] },
    {
      type: "checkboxes",
      inline: true,
      options: ["Receipt attached", "Change returned: $________", "Receipt missing (explain above)"],
    },
    {
      type: "paragraph",
      text: "Individual petty cash purchases may not exceed [$ amount]. Larger purchases must go through the purchase request or reimbursement process.",
    },
    { type: "signatures", signers: ["Recipient", "Petty cash custodian"] },
    { type: "heading", text: "2. Running Petty Cash Log" },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Authorized fund amount", hint: "($)" },
        { label: "Custodian" },
        { label: "Month / year" },
      ],
    },
    {
      type: "table",
      columns: ["Date / initials", "Voucher # / paid to", "Purpose", "Amount out ($)", "Amount in / replenished ($)", "Balance ($)"],
      widths: [2, 3, 4, 2, 2, 2],
      rows: [
        ["", "Opening balance", "", "", "", ""],
        ...Array.from({ length: 11 }, () => ["", "", "", "", "", ""]),
      ],
    },
    {
      type: "note",
      text: "Subtract each amount out from the balance and add each replenishment. The person handling the cash initials every line.",
    },
    { type: "heading", text: "3. Monthly Reconciliation" },
    {
      type: "table",
      columns: ["Item", "Amount ($)"],
      widths: [5, 2],
      rows: [
        ["A. Cash counted in box", ""],
        ["B. Total of receipts / vouchers on hand", ""],
        ["C. Total (A + B)", ""],
        ["D. Authorized fund amount", ""],
        ["E. Over / (short) (C - D)", ""],
        ["Replenishment amount requested (equal to B)", ""],
      ],
    },
    {
      type: "fields",
      fields: [{ label: "Explanation of any overage or shortage", lines: 2 }],
    },
    { type: "signatures", signers: ["Custodian (counted by)", "Reviewer / finance"] },
  ],
};

export default form;
