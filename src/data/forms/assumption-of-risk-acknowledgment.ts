import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "assumption-of-risk-acknowledgment",
  title: "Assumption of Risk Acknowledgment",
  description:
    "Have participants confirm, statement by statement, that they understand and accept the inherent risks of an activity.",
  whenToUse:
    "Use this acknowledgment when you want participants to show they have actually read and understood the specific risks of an activity, such as a hike, a construction or cleanup project, a sports program, a ropes course or a trip. Customize the list of risks for each activity, then have each participant initial every statement and sign. It works well on its own for lower-risk activities or alongside a full liability waiver for higher-risk ones. A parent or guardian should initial and sign for participants under 18.",
  category: "risk-safety",
  tags: ["Liability", "Consent", "Events", "Youth & Minors", "Signature Required"],
  audience: ["Participants", "Parents & Guardians", "Volunteers"],
  keywords: [
    "assumption of risk", "risk acknowledgment", "inherent risks", "acknowledge risks",
    "initial each line", "hiking", "outdoor activity", "sports", "trip", "service project",
    "dangerous activity", "understand the risks", "risk form", "adventure", "physical activity",
  ],
  purpose:
    "To confirm that the participant has been informed of the inherent risks of [Activity Name], understands them, and voluntarily chooses to participate with [Organization Name].",
  body: [
    { type: "heading", text: "1. Participant and Activity" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Participant full name" },
        { label: "Date of birth", hint: "(MM/DD/YYYY)" },
        { label: "Activity" },
        { label: "Date(s) / location" },
      ],
    },
    { type: "heading", text: "2. Inherent Risks of [Activity Name]" },
    {
      type: "paragraph",
      text: "Participation in [Activity Name] involves risks that cannot be fully eliminated, even when everyone acts with reasonable care. These include, but are not limited to:",
    },
    {
      type: "list",
      items: [
        "Slips, trips and falls on uneven, wet or unstable surfaces.",
        "Strains, sprains, fractures, cuts, bruises and other physical injuries.",
        "Exposure to weather, heat, cold, sun, insects, plants and wildlife.",
        "Contact with other participants, equipment, tools or vehicles.",
        "Fatigue, dehydration or aggravation of existing health conditions.",
        "Delayed medical response due to location or distance from emergency services.",
        "[Add risks specific to this activity.]",
      ],
    },
    { type: "heading", text: "3. Participant Responsibilities" },
    {
      type: "list",
      items: [
        "Follow all instructions, rules and safety briefings from staff and leaders.",
        "Wear appropriate clothing, footwear and any required protective equipment.",
        "Stay within designated areas and with your assigned group.",
        "Tell a leader right away about any injury, illness, hazard or unsafe behavior.",
        "Know your own limits and stop or ask for help when you need to.",
      ],
    },
    { type: "heading", text: "4. Acknowledgments" },
    { type: "note", text: "Please write your initials next to each statement to show you have read and agree with it." },
    {
      type: "checkboxes",
      options: [
        "Initials ______  I have read the list of inherent risks above and had the chance to ask questions.",
        "Initials ______  I understand these risks may result in injury, illness, property loss or, in rare cases, death.",
        "Initials ______  I am participating voluntarily and accept these risks, known and unknown.",
        "Initials ______  I will follow the participant responsibilities listed above and all staff instructions.",
        "Initials ______  I am physically able to participate and have disclosed any condition that may affect my safety.",
        "Initials ______  I understand [Organization Name] may remove me from the activity if I act unsafely.",
        "Initials ______  I authorize [Organization Name] to seek emergency medical care for me if I cannot consent myself.",
      ],
    },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Emergency contact name" },
        { label: "Emergency contact phone" },
      ],
    },
    { type: "heading", text: "5. Signatures" },
    {
      type: "paragraph",
      text: "By signing below, I confirm that I have read and understand this acknowledgment. If the participant is under 18, the parent or legal guardian confirms they have reviewed these risks with the participant and consents to their participation.",
    },
    { type: "signatures", signers: ["Participant", "Parent / legal guardian (if participant is under 18)"] },
  ],
};

export default form;
