import type { FormTemplate } from "@/lib/catalog/types";

const form: FormTemplate = {
  slug: "media-release-minors",
  title: "Media Release for Minors (Parent/Guardian Consent)",
  description:
    "Let parents and guardians choose whether, and how, photos and videos of their child may be used in your communications.",
  whenToUse:
    "Ask a parent or legal guardian to complete this release for every child or teen under 18 before they appear in photos, videos or stories you share publicly. Collect it at program registration, camp enrollment or the start of a season so staff know which children can be featured. Keep a simple list of children with \"no name\" or \"no media\" choices for photographers and social media volunteers. Honor every choice, and never publish a child's school, address or other details that could identify where to find them.",
  category: "media",
  tags: ["Photos & Media", "Consent", "Youth & Minors", "Events", "Signature Required"],
  audience: ["Parents & Guardians", "Participants"],
  keywords: [
    "kids", "children", "child photo release", "photos of kids", "parent permission",
    "guardian consent", "camp pictures", "soccer", "youth", "student photos", "teen",
    "minor", "after school", "video of kids", "social media kids", "school pictures",
  ],
  purpose:
    "To record a parent or legal guardian's choice about how [Organization Name] may use photographs, video and recordings of their child.",
  body: [
    { type: "heading", text: "1. Child Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Child's full name" },
        { label: "Age" },
        { label: "Program / team / group" },
        { label: "Season or dates" },
      ],
    },
    { type: "heading", text: "2. Parent / Guardian Information" },
    {
      type: "fields",
      columns: 2,
      fields: [
        { label: "Parent / guardian name" },
        { label: "Relationship to child" },
        { label: "Phone" },
        { label: "Email" },
      ],
    },
    { type: "heading", text: "3. Permission Level" },
    { type: "note", text: "Please check ONE option." },
    {
      type: "checkboxes",
      options: [
        "FULL PERMISSION: [Organization Name] may photograph, film and record my child and use these images with my child's first name in its communications.",
        "PERMISSION WITHOUT NAME: [Organization Name] may use images of my child, but must NOT identify my child by name.",
        "NO MEDIA: Please do not knowingly photograph or film my child for publication. I understand my child may appear unidentified in the background of group or crowd images.",
      ],
    },
    { type: "heading", text: "4. How Images May Be Used" },
    {
      type: "paragraph",
      text: "With permission, images and recordings may appear on [Organization Name]'s website, social media, newsletters, printed materials, annual reports, fundraising appeals, grant proposals and in news coverage about the organization's programs.",
    },
    { type: "heading", text: "5. Our Commitments to Protect Your Child" },
    {
      type: "list",
      items: [
        "We will never publish your child's last name, home address, school, phone number, email or birthday.",
        "We will not publish images that show identifying details such as a school logo with location, house numbers or a vehicle license plate.",
        "We will only use images that show children appropriately dressed and in a respectful context.",
        "We will not sell images of your child or give them to third parties for their own commercial use.",
        "We will honor a request to remove an image from materials we control online.",
      ],
    },
    { type: "heading", text: "6. Additional Terms" },
    {
      type: "paragraph",
      text: "I understand that no payment or other compensation will be provided for the use of these images, and that [Organization Name] owns the images it creates. I may change or withdraw this permission at any time by notifying [Contact Name] in writing at [Email / Address]; materials already printed or distributed may not be recalled. I understand that photos taken by other families or members of the public at events are outside [Organization Name]'s control.",
    },
    {
      type: "paragraph",
      text: "I am the parent or legal guardian of the child named above, and I have the authority to sign this release on the child's behalf.",
    },
    { type: "signatures", signers: ["Parent / legal guardian"] },
    {
      type: "note",
      text: "Office use: Permission level recorded in roster ________  Date ________  Initials ________",
    },
  ],
};

export default form;
