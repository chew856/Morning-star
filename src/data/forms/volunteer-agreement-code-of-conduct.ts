import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "volunteer-agreement-code-of-conduct",
  title: "Volunteer Agreement and Code of Conduct",
  description:
    "Set clear expectations for volunteers and record their agreement to your code of conduct.",
  whenToUse:
    "Have each volunteer read and sign this agreement during orientation, before their first shift, and keep the signed copy in their volunteer file. It explains what volunteers can expect from your organization and what you expect from them, including conduct, safety, confidentiality and boundaries with participants. Go over it in person, invite questions, and add any program-specific rules. Ask volunteers to renew it each year or whenever your policies change.",
  category: "volunteers",
  tags: ["People & Workers", "Policies & Compliance", "Ethics", "Onboarding", "Confidentiality", "Signature Required"],
  audience: ["Volunteers", "Administrators"],
  keywords: [
    "event volunteers", "new volunteers", "volunteers helping at an event", "volunteer agreement", "code of conduct", "volunteer rules", "volunteer policy",
    "expectations", "behavior", "volunteer handbook", "volunteer contract", "commitment",
    "boundaries", "volunteer orientation", "conduct policy", "volunteer responsibilities",
    "dress code", "harassment",
  ],
  purpose:
    "To set out the mutual commitments between [Organization Name] and its volunteers and the standards of conduct every volunteer agrees to follow.",
  body: [
    { type: "heading", text: "Volunteer Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Volunteer name" },
        { label: "Volunteer role / assignment" },
        { label: "Program / location" },
        { label: "Volunteer supervisor" },
      ],
    },
    { type: "heading", text: "1. Our Commitment to You" },
    {
      type: "paragraph",
      text: "[Organization Name] values the time and talent of every volunteer. We will:",
    },
    {
      type: "list",
      items: [
        "Provide a clear description of your role, an orientation and the training you need.",
        "Give you a named supervisor and a safe place to raise questions or concerns.",
        "Treat you with respect and keep your personal information confidential.",
        "Recognize your contributions and listen to your ideas and feedback.",
      ],
    },
    { type: "heading", text: "2. Your Commitment to Us" },
    {
      type: "list",
      items: [
        "Arrive on time for scheduled shifts and give at least [24 hours] notice if you cannot attend.",
        "Record your hours accurately and sign in and out as directed.",
        "Complete required orientation and training, and follow the instructions of your supervisor.",
        "Represent [Organization Name] positively, and do not speak on its behalf to the media or public unless authorized.",
      ],
    },
    { type: "heading", text: "3. Code of Conduct" },
    {
      type: "paragraph",
      text: "While volunteering for [Organization Name], I agree to:",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "Treat participants, staff, volunteers and visitors with dignity, courtesy and respect, without discrimination of any kind.",
        "Not engage in harassment, bullying, threats, violence or abusive language of any kind.",
        "Keep appropriate boundaries with participants: no private meetings, gifts, loans, romantic relationships or personal social-media contact outside of approved program activities.",
        "When working with minors or vulnerable adults, follow all supervision and safety rules, including never being alone with a participant unless authorized under program policy.",
        "Keep confidential all personal information about participants, donors, staff and volunteers, during and after my service.",
        "Not volunteer while under the influence of alcohol, cannabis or illegal drugs, and not bring weapons onto program premises.",
        "Follow safety procedures, use equipment only as trained, and report any injury, incident or unsafe condition right away.",
        "Report any suspected abuse, neglect or misconduct to [Supervisor / Designated Contact] immediately, and to authorities where required by applicable law.",
        "Handle any money, donations or property of [Organization Name] honestly and only as authorized.",
        "Avoid conflicts of interest and not use my volunteer role for personal gain, selling, recruiting or promoting political or religious views to participants.",
        "Dress appropriately for my role and follow any dress code provided: [Dress Code Details].",
      ],
    },
    { type: "heading", text: "4. General Terms" },
    {
      type: "paragraph",
      text: "I understand that I am a volunteer, that I will not receive wages or employment benefits for my service, and that this agreement is not a contract of employment. Either I or [Organization Name] may end my volunteer service at any time. I understand that failing to follow this code of conduct may result in a change of assignment or the end of my volunteer role, and that serious concerns may be reported to the appropriate authorities.",
    },
    { type: "heading", text: "5. Acknowledgment" },
    {
      type: "checkboxes",
      options: [
        "I have read and understand this agreement and code of conduct, and I have had a chance to ask questions.",
        "I have received or been shown [Organization Name]'s volunteer handbook and related policies.",
        "I agree to follow these commitments and standards while volunteering for [Organization Name].",
      ],
    },
    { type: "signatures", signers: ["Volunteer", "Parent / guardian (if volunteer is under 18)", "Volunteer supervisor / coordinator"] },
  ],
};

export default form;
