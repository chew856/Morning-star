import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "confidentiality-agreement",
  title: "Confidentiality Agreement (Staff and Volunteers)",
  description:
    "Have staff and volunteers agree to protect the private information of participants, donors, colleagues and the organization.",
  whenToUse:
    "Ask every new employee, volunteer, intern and board member who may see private information to sign this agreement before they start, and keep it in their file. It is especially important for anyone working with participant records, donor data, health or financial information, or children and families. Walk through the agreement in person and give real examples of what is confidential in your setting. Have people re-sign when their role changes significantly or as part of an annual policy review.",
  category: "staff-hr",
  tags: ["People & Workers", "Confidentiality", "Policies & Compliance", "Onboarding", "Ethics", "Signature Required"],
  audience: ["Staff", "Volunteers", "Board", "Administrators"],
  keywords: [
    "confidentiality", "confidential", "non-disclosure", "NDA", "privacy", "private information",
    "data protection", "client records", "donor information", "sensitive information",
    "secrecy", "volunteer agreement", "staff agreement", "personal information", "records",
  ],
  purpose:
    "To set out the responsibilities of staff and volunteers of [Organization Name] to protect confidential information they see or hear in the course of their work.",
  body: [
    { type: "heading", text: "Person Signing" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Full name" },
        { label: "Role / position" },
        { label: "Program / department" },
        { label: "Start date" },
      ],
    },
    {
      type: "checkboxes",
      label: "I am a",
      inline: true,
      options: ["Employee", "Volunteer", "Intern", "Board member", "Contractor", "Other: ____________"],
    },
    { type: "heading", text: "1. What Is Confidential Information" },
    {
      type: "paragraph",
      text: "Confidential information is any non-public information that I learn through my work with [Organization Name], whether written, electronic or spoken. It includes, but is not limited to:",
    },
    {
      type: "list",
      items: [
        "Names, contact details, personal circumstances, case notes and records of participants, clients and their families.",
        "Health, medical, financial, immigration, legal or other sensitive personal information.",
        "Donor, member and supporter information, including giving history and contact lists.",
        "Personnel, payroll and volunteer records of other staff and volunteers.",
        "Internal financial information, plans, contracts, passwords and organizational data not released to the public.",
      ],
    },
    {
      type: "paragraph",
      text: "Information that is already publicly available through no fault of mine is not confidential.",
    },
    { type: "heading", text: "2. My Responsibilities" },
    {
      type: "list",
      ordered: true,
      items: [
        "I will use confidential information only as needed to carry out my duties for [Organization Name].",
        "I will not share confidential information with anyone, inside or outside the organization, who does not need it for their work, unless I am authorized to do so.",
        "I will not discuss participants or donors in public places or on social media, and I will not share photos or identifying details without proper consent.",
        "I will keep paper records secured, lock my screen, protect passwords, and use only approved devices and accounts for organization data.",
        "I will not copy, remove or forward confidential records except as my role requires and as authorized.",
        "I will report any loss, theft or accidental disclosure of confidential information to [Supervisor / Privacy Contact] promptly.",
        "When my role ends, I will return or securely destroy all confidential information in my possession, as directed by [Organization Name].",
      ],
    },
    { type: "heading", text: "3. Exceptions" },
    {
      type: "paragraph",
      text: "This agreement does not prevent me from disclosing information when required by law or court order, when necessary to prevent serious harm to someone, when making a report of suspected abuse or neglect as required by applicable law and [Organization Name]'s policy, or when reporting suspected wrongdoing to an appropriate authority. When possible, I will consult [Supervisor / Privacy Contact] before making such a disclosure.",
    },
    { type: "heading", text: "4. Duration and Consequences" },
    {
      type: "paragraph",
      text: "My obligations under this agreement begin when I sign it and continue after my employment, volunteer service or other relationship with [Organization Name] ends. I understand that a breach of this agreement may result in disciplinary action, up to and including dismissal or ending of my volunteer role, and may expose me to legal action in accordance with applicable law.",
    },
    { type: "heading", text: "5. Acknowledgment" },
    {
      type: "paragraph",
      text: "I have read this agreement, have had the opportunity to ask questions, and agree to follow it. I understand that if I am unsure whether information is confidential, I should treat it as confidential and ask [Supervisor / Privacy Contact].",
    },
    { type: "signatures", signers: ["Staff member / volunteer", "Witness or supervisor for [Organization Name]"] },
  ],
};

export default form;
