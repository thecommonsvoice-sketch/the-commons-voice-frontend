import {
  Home,
  Tv,
  Film,
  Briefcase,
  HeartPulse,
  Palette,
  Bike,
  TrendingUp
} from "lucide-react";

export const portalNav = [
  { label: "Home", href: "/", icon: Home },
  { label: "TV", href: "/tv", icon: Tv },
  { label: "Sports", href: "/sports", icon: Bike },
  // {
  //   label: "Election Hub",
  //   href: "/election",
  //   icon: BarChart3,
  //   children: [
  //     { label: "2025 Elections", href: "/election/2025" },
  //     { label: "Exit Polls", href: "/election/polls" },
  //   ],
  // },
  { label: "Life+Style", href: "/lifestyle", icon: Palette },
  { label: "Business", href: "/business", icon: Briefcase },
  { label: "Finance", href: "/finance", icon: TrendingUp },
  { label: "Health", href: "/health", icon: HeartPulse },
  // { label: "Fact Check", href: "/fact-check", icon: CheckCircle },
];
