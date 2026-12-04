import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "sponsorship-agreement",
  title: "Sponsorship Agreement",
  description:
    "Set out what a business sponsor pays, what recognition it receives, how its logo may be used and what happens if plans change.",
  whenToUse:
    "Use this agreement whenever a business, foundation or other organization sponsors an event, program or season in exchange for recognition. Agreeing in writing on the sponsorship level, benefits, payment dates and logo use avoids misunderstandings and helps you deliver exactly what was promised. Fill in your sponsorship levels and benefits before sending, and attach a benefits sheet if you have one. Because sponsorship arrangements can have tax and legal implications for both parties, consider having a qualified advisor review larger or more complex agreements.",
  category: "fundraising",
  tags: ["Funding", "Partnerships", "Events", "Donor Relations", "Signature Required"],
  audience: ["Sponsors & Partners", "Administrators", "Board"],
  keywords: [
    "sponsor", "sponsorship", "corporate sponsor", "event sponsor", "business sponsor",
    "sponsorship contract", "sponsor agreement", "logo use", "gala sponsor", "golf tournament",
    "fun run", "title sponsor", "presenting sponsor", "sponsorship levels", "sponsor benefits",
    "corporate partnership",
  ],
  purpose:
    "To set out the terms under which [Sponsor Name] will sponsor [Event/Program Name] organized by [Organization Name].",
  body: [
    { type: "heading", text: "1. Parties" },
    {
      type: "paragraph",
      text: "This Sponsorship Agreement (\"Agreement\") is made on [Date] between [Organization Name], a nonprofit organization located at [Address] (\"Organization\"), and the sponsor named below (\"Sponsor\").",
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Sponsor legal name" },
        { label: "Primary contact" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "fields", fields: [{ label: "Sponsor address" }] },
    { type: "heading", text: "2. Event or Program" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Event / program name" },
        { label: "Date(s)" },
        { label: "Location" },
        { label: "Expected attendance / reach" },
      ],
    },
    { type: "heading", text: "3. Sponsorship Level" },
    {
      type: "checkboxes",
      options: [
        "[Level 1, e.g., Presenting Sponsor]: $________",
        "[Level 2, e.g., Gold Sponsor]: $________",
        "[Level 3, e.g., Silver Sponsor]: $________",
        "[Level 4, e.g., Community Sponsor]: $________",
        "In-kind sponsorship. Description: ______________________________",
      ],
    },
    { type: "heading", text: "4. Sponsor Benefits" },
    { type: "note", text: "List the specific benefits for the level selected, or attach a benefits sheet." },
    {
      type: "fields",
      fields: [{ label: "Benefits to be provided (e.g., logo on banner and website, social media mentions, event tickets, booth space, remarks from stage)", lines: 4 }],
    },
    {
      type: "paragraph",
      text: "Recognition will acknowledge the Sponsor's support and may include the Sponsor's name, logo and website address. The Organization will not provide advertising, such as qualitative or comparative statements about the Sponsor's products or services, price information, or endorsements.",
    },
    { type: "heading", text: "5. Payment Terms" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Total sponsorship amount", hint: "($)" },
        { label: "Payment due date(s)" },
      ],
    },
    {
      type: "paragraph",
      text: "Payment is due by [Due Date] to secure the benefits listed, including deadlines for printed materials. Checks are payable to [Organization Name]; card and electronic payments can be made at [Payment URL]. The Organization will provide a written acknowledgment of payment.",
    },
    { type: "heading", text: "6. Logo Use and Trademark License" },
    {
      type: "paragraph",
      text: "The Sponsor grants the Organization a limited, non-exclusive, royalty-free license to use the Sponsor's name and logo solely to provide the benefits in this Agreement, and will supply print-ready artwork by [Artwork Deadline]. The Organization grants the Sponsor a similar license to use the Organization's name and logo to publicize its sponsorship, subject to the Organization's prior approval of each use. Each party keeps all rights to its own marks, and all licenses end when this Agreement ends.",
    },
    { type: "heading", text: "7. No Endorsement" },
    {
      type: "paragraph",
      text: "This sponsorship does not mean that the Organization endorses the Sponsor's products, services or positions. Neither party may state or imply such an endorsement. The Organization keeps full control over its programs, content and messaging.",
    },
    { type: "heading", text: "8. Cancellation" },
    {
      type: "paragraph",
      text: "If the Organization cancels the event or program for reasons other than circumstances beyond its reasonable control, it will refund the payment received or, if the Sponsor agrees, apply it to a rescheduled or future event. If the event is canceled or changed due to circumstances beyond either party's reasonable control (such as severe weather, public health orders or venue loss), the parties will work in good faith to provide substitute recognition, and refunds will be [describe policy]. If the Sponsor cancels, payments already made are [refundable / non-refundable] once materials have been produced.",
    },
    { type: "heading", text: "9. Term and Termination" },
    {
      type: "paragraph",
      text: "This Agreement begins on the date of the last signature and ends on [End Date] or when all benefits have been delivered, whichever is later. Either party may end this Agreement with written notice if the other party materially breaches it and does not correct the breach within [10] days. The Organization may also end it if association with the Sponsor would, in the Organization's reasonable judgment, harm its reputation or mission, in which case any unearned payment will be refunded.",
    },
    { type: "heading", text: "10. General" },
    {
      type: "paragraph",
      text: "This Agreement is the entire agreement between the parties on this subject and may be changed only in writing signed by both parties. It is governed by the laws of the State of [State]. If any part is found unenforceable, the rest remains in effect.",
    },
    { type: "signatures", signers: ["For [Organization Name] (name and title)", "For Sponsor (name and title)"] },
  ],
};

export default form;
