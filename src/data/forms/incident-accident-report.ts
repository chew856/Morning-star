import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "incident-accident-report",
  title: "Incident / Accident Report",
  description:
    "Document an injury, accident, near miss or safety incident accurately and promptly.",
  whenToUse:
    "Complete this report as soon as possible, ideally the same day, whenever someone is injured, becomes ill, or is involved in an accident, near miss, property damage or behavioral incident during your programs, events or on your premises. Use it for participants, visitors, volunteers and staff alike. A prompt, factual report protects the injured person, helps you follow up properly, supports insurance claims and shows where safety practices need to improve. Stick to observed facts and keep completed reports confidential.",
  category: "risk-safety",
  tags: ["Liability", "Emergency", "Health & Medical", "Recordkeeping", "Events", "Signature Required"],
  audience: ["Staff", "Volunteers", "Participants", "Administrators"],
  keywords: [
    "injury", "injured", "hurt", "accident", "slipped", "slip", "fell", "fall", "trip",
    "ankle", "broken", "cut", "bruise", "first aid", "ambulance", "near miss",
    "safety", "damage", "insurance claim", "report", "behavior",
  ],
  purpose:
    "To record the facts of an incident, injury, illness, near miss or property damage that occurred in connection with [Organization Name]'s programs, events or premises, and the actions taken in response.",
  body: [
    { type: "heading", text: "1. Incident Details" },
    {
      type: "fields",
      columns: 3,
      fields: [
        { label: "Date of incident" },
        { label: "Time", hint: "(AM/PM)" },
        { label: "Date of report" },
      ],
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Location / address" },
        { label: "Program or event name" },
      ],
    },
    {
      type: "checkboxes",
      label: "Type of incident (check all that apply)",
      inline: true,
      options: [
        "Injury",
        "Illness",
        "Near miss",
        "Property damage",
        "Behavioral incident",
        "Missing person",
        "Vehicle accident",
        "Other",
      ],
    },
    { type: "heading", text: "2. Person(s) Involved" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Full name" },
        { label: "Age / date of birth" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "fields", fields: [{ label: "Home address" }] },
    {
      type: "checkboxes",
      label: "This person is a",
      inline: true,
      options: ["Participant", "Volunteer", "Staff member", "Visitor", "Minor (under 18)", "Other"],
    },
    {
      type: "fields",
      fields: [{ label: "If a minor: parent/guardian name and phone" }],
    },
    { type: "heading", text: "3. Description of What Happened" },
    {
      type: "note",
      text: "Describe the events in order, using facts only. Include what the person was doing, equipment involved and conditions (weather, lighting, surface). Do not speculate about fault.",
    },
    { type: "fields", fields: [{ label: "Description", lines: 6 }] },
    { type: "heading", text: "4. Injury or Illness (if applicable)" },
    {
      type: "checkboxes",
      label: "Part of body affected",
      inline: true,
      options: ["Head / face", "Neck / back", "Arm / hand", "Leg / foot / ankle", "Torso", "Other"],
    },
    {
      type: "fields",
      fields: [{ label: "Nature of injury (e.g., cut, sprain, burn, bruise)", lines: 2 }],
    },
    {
      type: "checkboxes",
      label: "Response given",
      options: [
        "No treatment needed",
        "First aid given on site (describe below)",
        "Person declined first aid",
        "Sent home / picked up by family",
        "Advised to see a doctor",
        "Emergency services (911) called",
        "Transported to hospital",
      ],
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "First aid given by" },
        { label: "Hospital / clinic (if any)" },
      ],
    },
    { type: "fields", fields: [{ label: "Treatment details", lines: 2 }] },
    { type: "heading", text: "5. Witnesses" },
    {
      type: "table",
      columns: ["Witness name", "Phone / email", "Relationship (participant, staff, etc.)"],
      widths: [3, 3, 3],
      rows: 3,
    },
    { type: "heading", text: "6. Notifications and Follow-Up" },
    {
      type: "checkboxes",
      label: "Notified",
      options: [
        "Parent / guardian — date and time: ____________",
        "Supervisor / program director — date and time: ____________",
        "Executive director — date and time: ____________",
        "Insurance carrier — date: ____________",
        "Police — report number: ____________",
      ],
    },
    {
      type: "fields",
      fields: [
        { label: "Contributing factors (equipment, environment, supervision, etc.)", lines: 2 },
        { label: "Corrective actions taken or recommended to prevent recurrence", lines: 3 },
      ],
    },
    { type: "heading", text: "7. Certification" },
    {
      type: "paragraph",
      text: "I certify that the information in this report is true and complete to the best of my knowledge. I understand this report is a confidential internal record of [Organization Name] and is not an admission of liability by any party.",
    },
    {
      type: "fields",
      columns: 2,
      fields: [{ label: "Report completed by (name and role)" }, { label: "Phone" }],
    },
    { type: "signatures", signers: ["Person completing report", "Supervisor reviewing report"] },
    {
      type: "note",
      text: "Office use: Date received ________  Follow-up completed ________  Filed by ________",
    },
  ],
};

export default form;
