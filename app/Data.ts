import {
  Activity,
  ArrowLeftRight,
  Home,
  LayoutDashboard,
  LogOutIcon,
  Monitor,
  Settings,
} from "lucide-react";

export const navItems = [
  { label: "Products", href: "#Feature" },
  { label: "Solutions", href: "#Feature" },
  { label: "Developers", href: "#Footer" },
];

export const navButtons = [
  {
    label: "Sign in",
    href: "#",
  },
  {
    label: "Patner With Us",
    href: "#",
  },
];

export const mainNavItems = [
  {
    title: "Overview",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Transactions",
    url: "/dashboard/transactions",
    icon: ArrowLeftRight,
  },
  {
    title: "Terminals",
    url: "/dashboard/terminals",
    icon: Monitor,
  },
  {
    title: "Routes",
    url: "/dashboard/routes",
    icon: Home,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];

export const bottomNavItems = [
  {
    title: "System Health",
    url: "/dashboard/system-health",
    icon: Activity,
  },
  {
    title: "Sign Out",
    url: "/dashboard/logout",
    icon: LogOutIcon,
  },
];