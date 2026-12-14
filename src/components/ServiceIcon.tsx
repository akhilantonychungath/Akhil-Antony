import {
  Briefcase,
  GraduationCap,
  Layers,
  Layout,
  Palette,
  ShoppingBag,
} from 'lucide-react';
import type { ServiceItem } from '../data/portfolioData';

/** Renders the Lucide icon matching a service item's icon key. */
export function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const iconClass = 'w-7 h-7 text-[#FF014F]';
  switch (icon) {
    case 'graduationCap':
      return <GraduationCap className={iconClass} strokeWidth={1.7} />;
    case 'briefcase':
      return <Briefcase className={iconClass} strokeWidth={1.7} />;
    case 'layout':
      return <Layout className={iconClass} strokeWidth={1.7} />;
    case 'palette':
      return <Palette className={iconClass} strokeWidth={1.7} />;
    case 'layers':
      return <Layers className={iconClass} strokeWidth={1.7} />;
    case 'shoppingBag':
      return <ShoppingBag className={iconClass} strokeWidth={1.7} />;
  }
}
