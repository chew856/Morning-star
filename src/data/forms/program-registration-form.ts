import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "program-registration-form",
  title: "Program Registration Form",
  description:
    "Enroll participants in a program, class or session and collect contact, emergency and accessibility details.",
  whenToUse:
    "Use this form to register adults or youth for a program, class, camp, workshop or recurring session. It gathers what your team needs to welcome each participant safely: contact information, emergency contacts, health or accessibility needs, fees and scholarship requests, and acknowledgment of your policies. Parents or guardians should complete and sign it for participants under 18. Pair it with your separate media release, and store completed forms securely since they contain personal and health information.",
  category: "programs",
  tags: ["Registration", "Events", "Youth & Minors", "Health & Medical", "Consent", "Signature Required"],
  audience: ["Participants", "Parents & Guardians", "Staff"],
  keywords: [
    "registration", "sign up", "enrollment", "enroll", "intake", "camp registration",
    "class sign up", "after school", "workshop", "participant information",
    "emergency contact", "allergies", "scholarship", "fee waiver", "youth program",
  ],
  purpose:
    "To register participants in [Program Name] offered by [Organization Name] and to collect the information needed to serve them safely and well.",
  body: [
    { type: "heading", text: "1. Participant Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Participant full name" },
        { label: "Preferred name / pronouns (optional)" },
        { label: "Date of birth" },
        { label: "Age / grade (if applicable)" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "fields", fields: [{ label: "Home address (street, city, state, ZIP)" }] },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Parent / guardian name (if under 18)" },
        { label: "Parent / guardian phone and email" },
      ],
    },
    { type: "heading", text: "2. Program Selection" },
    {
      type: "table",
      columns: ["Program / session", "Dates", "Days / times", "Location", "Fee"],
      widths: [4, 2, 2, 3, 1],
      rows: [
        ["[Program / session 1]", "", "", "", ""],
        ["[Program / session 2]", "", "", "", ""],
        ["[Program / session 3]", "", "", "", ""],
      ],
    },
    { type: "note", text: "Check or circle the session(s) you are registering for." },
    { type: "heading", text: "3. Emergency Contacts" },
    {
      type: "table",
      columns: ["Name", "Relationship", "Phone", "Authorized for pickup?"],
      widths: [3, 2, 3, 2],
      rows: 2,
    },
    { type: "heading", text: "4. Health and Accessibility" },
    {
      type: "fields",
      fields: [
        { label: "Allergies (food, medication, insect, other) and reactions", lines: 2 },
        { label: "Medical conditions or medications staff should know about", lines: 2 },
        { label: "Accessibility, language, dietary or other support needs", lines: 2 },
      ],
    },
    {
      type: "note",
      text: "This information is kept confidential and shared only with staff who need it to provide a safe experience.",
    },
    { type: "heading", text: "5. Demographics (Optional and Voluntary)" },
    {
      type: "note",
      text: "Answering is optional and will not affect eligibility. Responses are reported only in summary form to help us and our funders understand who we serve.",
    },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Gender" },
        { label: "Race / ethnicity" },
        { label: "Primary language" },
        { label: "Household size" },
        { label: "ZIP code" },
        { label: "Other" },
      ],
    },
    { type: "heading", text: "6. How Did You Hear About Us?" },
    {
      type: "checkboxes",
      inline: true,
      options: ["Friend or family", "School", "Social media", "Website", "Flyer / poster", "Community partner", "Returning participant", "Other: ____________"],
    },
    { type: "heading", text: "7. Fees and Scholarship" },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Total fee", hint: "($)" },
        { label: "Amount paid", hint: "($)" },
        { label: "Payment method" },
      ],
    },
    {
      type: "checkboxes",
      options: [
        "I would like to request a full or partial scholarship / fee reduction. (Requests are confidential and do not affect acceptance.)",
      ],
    },
    { type: "fields", fields: [{ label: "Amount you are able to pay, or other information", hint: "(optional)" }] },
    { type: "heading", text: "8. Photo Consent" },
    {
      type: "checkboxes",
      label: "[Organization Name] may photograph or record program activities.",
      options: [
        "I give permission for photos / video of the participant to be used (a separate Media Release form must be signed).",
        "Please do not photograph or record the participant.",
      ],
    },
    { type: "heading", text: "9. Policies and Acknowledgment" },
    {
      type: "list",
      items: [
        "I have received and reviewed [Organization Name]'s program policies, including behavior expectations, attendance, cancellation and refund policies.",
        "I confirm the information on this form is accurate and I will notify staff of any changes.",
        "In a medical emergency, I authorize staff to seek emergency care for the participant if I cannot be reached, and I accept responsibility for related costs.",
        "I understand participation is voluntary and that staff may contact me about the participant's needs or progress.",
      ],
    },
    { type: "signatures", signers: ["Participant (if 18 or older) or parent / guardian"] },
    {
      type: "note",
      text: "Office use: Date received ________  Fee paid / waived ________  Entered by ________",
    },
  ],
};

export default form;
