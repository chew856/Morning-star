import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "participant-medical-information-consent",
  title: "Participant Medical Information and Consent",
  description:
    "Gather a participant's health information, medications and insurance, with consent to emergency treatment and medication administration.",
  whenToUse:
    "Use this form for camps, overnight trips, after-school and youth programs, sports leagues and any activity where staff may need to respond to a health issue or give medication. Collect it before the program starts and ask families to update it whenever something changes. Bring a copy (or secure access) on outings so staff can share it with emergency responders. Store forms confidentially and share them only with staff who need the information to keep the participant safe.",
  category: "risk-safety",
  tags: ["Liability", "Health & Medical", "Consent", "Youth & Minors", "Emergency", "Confidentiality", "Signature Required"],
  audience: ["Participants", "Parents & Guardians", "Staff"],
  keywords: [
    "medical form", "health form", "camp medical form", "allergies", "medications",
    "medicine", "consent to treat", "emergency treatment", "insurance information",
    "health history", "EpiPen", "inhaler", "medication authorization", "kids health",
    "trip medical", "health care consent",
  ],
  purpose:
    "To give [Organization Name] the health information it needs to keep the participant safe during [Program Name], and to record consent for emergency treatment and, if applicable, medication administration.",
  body: [
    { type: "heading", text: "1. Participant Information" },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Full name" },
        { label: "Date of birth" },
        { label: "Age" },
      ],
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Program / session" },
        { label: "Parent / guardian name (if under 18)" },
      ],
    },
    { type: "heading", text: "2. Emergency Contacts" },
    {
      type: "table",
      columns: ["Name", "Relationship", "Mobile phone", "Other phone"],
      widths: [3, 2, 2, 2],
      rows: 2,
    },
    { type: "heading", text: "3. Health Information" },
    {
      type: "checkboxes",
      label: "Does the participant have any of the following? (check all that apply)",
      inline: true,
      options: [
        "Asthma",
        "Diabetes",
        "Seizures / epilepsy",
        "Heart condition",
        "Bleeding disorder",
        "ADHD / behavioral",
        "Recent injury or surgery",
        "Other",
      ],
    },
    {
      type: "fields",
      fields: [
        { label: "Details, care instructions and any activity restrictions", lines: 3 },
      ],
    },
    { type: "heading", text: "4. Allergies" },
    {
      type: "checkboxes",
      inline: true,
      options: ["No known allergies", "Food", "Medication", "Insect stings", "Environmental / seasonal", "Latex"],
    },
    {
      type: "fields",
      fields: [{ label: "Allergen(s), typical reaction and treatment", lines: 2 }],
    },
    {
      type: "checkboxes",
      options: ["Participant carries an epinephrine auto-injector (EpiPen)", "Participant carries a rescue inhaler"],
    },
    { type: "heading", text: "5. Current Medications" },
    { type: "note", text: "Include prescription and over-the-counter medications to be taken during the program." },
    {
      type: "table",
      columns: ["Medication", "Dose", "Time(s) given", "Reason", "Self-carry? (Y/N)"],
      widths: [3, 2, 2, 3, 2],
      rows: 4,
    },
    { type: "heading", text: "6. Physician and Insurance" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Physician name" },
        { label: "Physician phone" },
        { label: "Insurance provider" },
        { label: "Policy / member number" },
        { label: "Policyholder name" },
        { label: "Insurance phone" },
      ],
    },
    {
      type: "checkboxes",
      options: ["Participant has no health insurance"],
    },
    { type: "heading", text: "7. Consent to Emergency Treatment" },
    {
      type: "paragraph",
      text: "In a medical emergency, I authorize [Organization Name] staff to obtain first aid, emergency medical care and transportation for the participant, and I authorize licensed medical providers to administer treatment they consider necessary. [Organization Name] will make every reasonable effort to contact me as soon as possible. I understand that I am responsible for the cost of any treatment or transportation.",
    },
    { type: "heading", text: "8. Medication Administration Authorization" },
    {
      type: "checkboxes",
      options: [
        "I authorize trained [Organization Name] staff to give the medications listed above as directed. Medications will be provided in original, labeled containers.",
        "I authorize staff to give the following over-the-counter medications as labeled, if needed: ______________________________",
        "I do NOT authorize staff to give any medication.",
      ],
    },
    { type: "heading", text: "9. Privacy" },
    {
      type: "paragraph",
      text: "[Organization Name] will keep this information confidential. It will be shared only with staff and volunteers who need it to care for the participant, and with medical or emergency personnel when needed. Completed forms are stored securely and disposed of according to [Organization Name]'s record retention policy.",
    },
    {
      type: "paragraph",
      text: "I confirm that the information on this form is complete and accurate, and I will inform [Organization Name] promptly of any changes.",
    },
    { type: "signatures", signers: ["Parent / legal guardian (or adult participant)"] },
  ],
};

export default form;
