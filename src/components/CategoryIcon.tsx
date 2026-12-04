import {
  BankIcon,
  BriefcaseIcon,
  CalendarCheckIcon,
  CameraIcon,
  GavelIcon,
  HandCoinsIcon,
  HandHeartIcon,
  ReceiptIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { CategoryId } from "@/lib/catalog/types";

const ICONS: Record<CategoryId, Icon> = {
  "staff-hr": BriefcaseIcon,
  volunteers: HandHeartIcon,
  "risk-safety": ShieldCheckIcon,
  media: CameraIcon,
  fundraising: HandCoinsIcon,
  grants: BankIcon,
  finance: ReceiptIcon,
  governance: GavelIcon,
  programs: CalendarCheckIcon,
};

export function CategoryIcon({ id, size = 18, className }: { id: CategoryId; size?: number; className?: string }) {
  const I = ICONS[id];
  return <I size={size} weight="duotone" className={className} aria-hidden="true" />;
}
