import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "liability-waiver-release",
  title: "Liability Waiver and Release",
  description:
    "A general release of liability for participants in your activities, with medical authorization and a parent/guardian section for minors.",
  whenToUse:
    "Have participants sign this waiver before they take part in activities that carry physical risk, such as sports, outdoor trips, service projects, fitness classes or events with equipment. Adults sign for themselves, and a parent or legal guardian must sign for any participant under 18. Fill in your organization's name, the activity and your state before use, and keep signed copies for as long as your insurer or attorney recommends. Waiver rules differ from state to state, so have a local attorney review the final version, especially for higher-risk activities.",
  category: "risk-safety",
  tags: ["Liability", "Consent", "Events", "Youth & Minors", "Health & Medical", "Signature Required"],
  audience: ["Participants", "Parents & Guardians", "Volunteers"],
  keywords: [
    "waiver", "release of liability", "hold harmless", "indemnity", "indemnification",
    "sign away", "permission slip", "sports waiver", "trip waiver", "field trip",
    "camp", "event waiver", "activity waiver", "minor waiver", "injury release",
    "risk release", "participant agreement",
  ],
  purpose:
    "To confirm that the participant understands the risks of [Activity/Event Name], voluntarily accepts them, and releases [Organization Name] from liability to the fullest extent permitted by applicable law.",
  body: [
    { type: "heading", text: "1. Participant Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Participant full name" },
        { label: "Date of birth", hint: "(MM/DD/YYYY)" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "fields", fields: [{ label: "Address" }] },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Activity / event" },
        { label: "Date(s) of activity" },
        { label: "Emergency contact name" },
        { label: "Emergency contact phone" },
      ],
    },
    { type: "heading", text: "2. Assumption of Risk" },
    {
      type: "paragraph",
      text: "I understand that participating in [Activity/Event Name] involves inherent risks, including but not limited to [list key risks, e.g., falls, collisions, strains, weather exposure, and travel]. These risks may result in property damage, illness, serious injury or, in rare cases, death. I am participating voluntarily and I knowingly accept these risks, whether they are known or unknown.",
    },
    { type: "heading", text: "3. Release and Waiver of Liability" },
    {
      type: "paragraph",
      text: "In consideration of being allowed to participate, I, for myself and my heirs, executors and assigns, release, waive and discharge [Organization Name] and its board members, officers, employees, volunteers, agents, sponsors and facility owners (the \"Released Parties\") from any and all claims, demands and causes of action arising out of or related to my participation, including claims caused by the ordinary negligence of the Released Parties, to the fullest extent permitted by applicable law. This release does not apply to gross negligence or willful misconduct.",
    },
    { type: "heading", text: "4. Indemnification" },
    {
      type: "paragraph",
      text: "I agree to indemnify and hold harmless the Released Parties from any loss, liability, damage or cost, including reasonable attorney's fees, that they may incur as a result of my participation or my actions, to the fullest extent permitted by applicable law.",
    },
    { type: "heading", text: "5. Participant Responsibilities" },
    {
      type: "list",
      items: [
        "I will follow all rules, safety instructions and directions from staff and volunteers.",
        "I will use required safety equipment and inform staff if equipment appears damaged or unsafe.",
        "I am in suitable physical condition to participate and will stop and inform staff if I feel unwell.",
        "I will not participate under the influence of alcohol or drugs that impair my judgment.",
      ],
    },
    { type: "heading", text: "6. Medical Authorization" },
    {
      type: "paragraph",
      text: "If I need medical attention and cannot consent for myself, I authorize [Organization Name] to obtain emergency medical care and transportation on my behalf. I agree to be responsible for the cost of any such care. [Organization Name] will make reasonable efforts to contact my emergency contact.",
    },
    {
      type: "fields",
      fields: [{ label: "Allergies or medical conditions staff should know about (optional)", lines: 2 }],
    },
    { type: "heading", text: "7. General Terms" },
    {
      type: "paragraph",
      text: "Severability: If any part of this agreement is found to be invalid or unenforceable, the remaining provisions will continue in full force and effect. Governing law: This agreement is governed by the laws of the State of [State]. This document is the entire agreement between the parties on this subject.",
    },
    {
      type: "paragraph",
      text: "I HAVE READ THIS DOCUMENT, I UNDERSTAND THAT I AM GIVING UP SUBSTANTIAL RIGHTS BY SIGNING IT, AND I SIGN IT VOLUNTARILY.",
    },
    { type: "heading", text: "8. Adult Participant Signature (18 or older)" },
    { type: "signatures", signers: ["Adult participant"] },
    { type: "heading", text: "9. Parent / Guardian Consent (participants under 18)" },
    {
      type: "paragraph",
      text: "I am the parent or legal guardian of the minor participant named above. I have read this document, I consent to the minor's participation, and I agree to its terms on behalf of the minor and myself, including the assumption of risk, release, indemnification and medical authorization, to the fullest extent permitted by applicable law.",
    },
    {
      type: "fields",
      columns: 2,
      fields: [{ label: "Relationship to minor" }, { label: "Parent / guardian phone" }],
    },
    { type: "signatures", signers: ["Parent / legal guardian"] },
  ],
};

export default form;
