import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "volunteer-emergency-contact-form",
  title: "Volunteer Emergency Contact Form",
  description:
    "Collect each volunteer's emergency contacts, physician and optional health information so you can act quickly if something goes wrong.",
  whenToUse:
    "Ask every volunteer to complete this form before their first shift, and invite them to update it once a year or whenever their details change. It gives your staff and volunteer leaders the names and numbers they need if a volunteer is injured, becomes ill or is involved in an emergency while serving. Health disclosures are optional, so volunteers share only what they are comfortable sharing. Store completed forms securely, limit access to people who need it, and bring copies (or secure digital access) to off-site events.",
  category: "volunteers",
  tags: ["People & Workers", "Emergency", "Health & Medical", "Consent", "Recordkeeping", "Signature Required"],
  audience: ["Volunteers", "Administrators"],
  keywords: [
    "event volunteers", "volunteer day", "emergency contact", "next of kin", "in case of emergency", "ICE", "volunteer info",
    "volunteer onboarding", "contact sheet", "allergies", "medical conditions", "doctor",
    "physician", "emergency care", "volunteer safety", "who to call", "medical authorization",
  ],
  purpose:
    "To give [Organization Name] the information needed to contact the right people and arrange appropriate care if a volunteer has an emergency while serving.",
  body: [
    { type: "heading", text: "1. Volunteer Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Full name" },
        { label: "Date of birth", hint: "(MM/DD/YYYY)" },
        { label: "Mobile phone" },
        { label: "Email" },
      ],
    },
    { type: "fields", fields: [{ label: "Home address" }] },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Volunteer role / program" },
        { label: "Preferred language (if not English)" },
      ],
    },
    { type: "heading", text: "2. Emergency Contacts" },
    { type: "note", text: "Please list two people who are usually reachable and are not volunteering alongside you." },
    { type: "paragraph", text: "Primary contact" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Name" },
        { label: "Relationship to you" },
        { label: "Mobile phone" },
        { label: "Other phone" },
      ],
    },
    { type: "paragraph", text: "Secondary contact" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Name" },
        { label: "Relationship to you" },
        { label: "Mobile phone" },
        { label: "Other phone" },
      ],
    },
    { type: "heading", text: "3. Physician and Insurance (optional)" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Physician / clinic name" },
        { label: "Physician phone" },
        { label: "Health insurance provider" },
        { label: "Policy / member number" },
      ],
    },
    { type: "heading", text: "4. Health Information (optional disclosure)" },
    {
      type: "note",
      text: "You are not required to share health information. Anything you choose to share will be kept confidential and used only to help you in an emergency or to make reasonable accommodations.",
    },
    {
      type: "fields",
      fields: [
        { label: "Allergies (food, medication, insect stings, latex, etc.) and usual reaction", lines: 2 },
        { label: "Medical conditions responders should know about (e.g., diabetes, asthma, seizures, heart condition)", lines: 2 },
        { label: "Emergency medication you carry and where it is kept (e.g., inhaler, EpiPen, glucose)", lines: 2 },
      ],
    },
    {
      type: "checkboxes",
      options: ["I prefer not to disclose health information at this time."],
    },
    { type: "heading", text: "5. Authorization for Emergency Care" },
    {
      type: "paragraph",
      text: "If I am injured or become ill while volunteering with [Organization Name] and I am unable to make decisions for myself, I authorize [Organization Name] staff and volunteer leaders to contact the people listed above and to call emergency services and seek emergency medical care on my behalf. I understand that [Organization Name] staff are not medical providers and that I am responsible for any costs of medical care or transportation I receive.",
    },
    {
      type: "paragraph",
      text: "I confirm that the information on this form is accurate, and I will notify [Volunteer Coordinator Name] at [Phone / Email] if it changes.",
    },
    { type: "signatures", signers: ["Volunteer", "Parent / guardian (required if volunteer is under 18)"] },
    {
      type: "note",
      text: "Office use: Date received ________  Entered in volunteer records ________  Next review date ________",
    },
  ],
};

export default form;
