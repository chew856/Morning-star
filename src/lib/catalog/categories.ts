import type { Category, CategoryId } from "./types";

/** Display metadata for each category. `icon` names a lucide-react icon. */
export const CATEGORIES: Category[] = [
  { id: "staff-hr", label: "Staff & HR", icon: "BriefcaseBusiness", description: "Hiring, onboarding, reviews and separations." },
  { id: "volunteers", label: "Volunteers", icon: "HandHeart", description: "Recruit, onboard and track volunteers." },
  { id: "risk-safety", label: "Risk & Safety", icon: "ShieldCheck", description: "Waivers, incident reports and medical consent." },
  { id: "media", label: "Media", icon: "Camera", description: "Photo and video permissions." },
  { id: "fundraising", label: "Fundraising & Donors", icon: "HeartHandshake", description: "Gifts, pledges, receipts and sponsorships." },
  { id: "grants", label: "Grants", icon: "Landmark", description: "Track, budget and report on grants." },
  { id: "finance", label: "Finance", icon: "Receipt", description: "Reimbursements, petty cash and purchasing." },
  { id: "governance", label: "Governance & Board", icon: "Gavel", description: "Board recruitment and ethics." },
  { id: "programs", label: "Programs", icon: "CalendarCheck", description: "Participant registration." },
];

const byId = new Map(CATEGORIES.map((c) => [c.id, c]));

export function getCategory(id: CategoryId): Category {
  const c = byId.get(id);
  if (!c) throw new Error(`Unknown category: ${id}`);
  return c;
}
