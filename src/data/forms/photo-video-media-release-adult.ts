import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "photo-video-media-release-adult",
  title: "Photo, Video and Media Release (Adult)",
  description:
    "Get an adult's permission to use their photo, video, voice and story in your website, social media, print and fundraising materials.",
  whenToUse:
    "Ask adult participants, volunteers, staff, donors and event guests to sign this release before you photograph, film or record them, or before you share their story. It is especially useful at events, program sessions, volunteer days and interviews for newsletters or campaigns. The opt-out choices let people say yes to some uses and no to others, so record their choices and respect them when you select images. For anyone under 18, use a parent/guardian media release instead.",
  category: "media",
  tags: ["Photos & Media", "Consent", "Events", "Recordkeeping", "Signature Required"],
  audience: ["Participants", "Volunteers", "Staff", "Donors"],
  keywords: [
    "photo release", "video release", "media consent", "model release", "picture permission",
    "photography consent", "filming", "social media", "testimonial", "story", "interview",
    "event photos", "use my picture", "image rights", "recording consent", "likeness",
  ],
  purpose:
    "To record whether, and how, [Organization Name] may use photographs, video, audio recordings and quotes of the person signing below.",
  body: [
    { type: "heading", text: "1. Your Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Full name" },
        { label: "Phone" },
        { label: "Email" },
        { label: "Event / program (if applicable)" },
      ],
    },
    { type: "heading", text: "2. Grant of Permission" },
    {
      type: "paragraph",
      text: "I grant [Organization Name], and those acting with its permission, the right to photograph, film and record me and to use, reproduce and publish my image, likeness, voice, name and written or spoken statements (together, \"Media\") to share the organization's mission and work. [Organization Name] may edit, crop or caption the Media, and owns the Media it creates. This permission has no geographic limit and continues until I revoke it as described below.",
    },
    { type: "heading", text: "3. How Media May Be Used" },
    {
      type: "list",
      items: [
        "The organization's website, blog and email newsletters.",
        "Social media accounts (for example Facebook, Instagram, LinkedIn, YouTube).",
        "Printed materials such as brochures, flyers, annual reports and posters.",
        "Fundraising appeals, grant proposals and donor communications.",
        "Presentations, displays and news media coverage about the organization.",
      ],
    },
    { type: "heading", text: "4. Your Choices" },
    { type: "note", text: "Check ONE option. If you check limited permission, also check the uses you do NOT want." },
    {
      type: "checkboxes",
      options: [
        "Full permission: you may use my Media as described above.",
        "Limited permission: you may use my Media, except as I have checked below.",
        "No permission: please do not photograph, film or record me, or publish my Media.",
      ],
    },
    {
      type: "checkboxes",
      label: "Limited permission: please do NOT",
      options: [
        "Use my full name (first name only, or no name)",
        "Use my Media on social media",
        "Use my Media in fundraising appeals",
        "Use my voice, quotes or personal story",
        "Use close-up or identifiable images of me (group or distant shots only)",
      ],
    },
    { type: "heading", text: "5. No Compensation" },
    {
      type: "paragraph",
      text: "I understand that I will not receive payment, royalties or other compensation for the use of my Media, and that I am not entitled to review or approve the final materials before they are published.",
    },
    { type: "heading", text: "6. Revocation" },
    {
      type: "paragraph",
      text: "I may withdraw this permission at any time by notifying [Contact Name] in writing at [Email / Address]. After receiving my request, [Organization Name] will stop using my Media in new materials and will make reasonable efforts to remove it from materials it controls online. I understand that materials already printed, distributed or shared by others may not be recalled.",
    },
    {
      type: "paragraph",
      text: "I am 18 years of age or older, I have read and understand this release, and I sign it voluntarily.",
    },
    { type: "signatures", signers: ["Participant"] },
  ],
};

export default form;
