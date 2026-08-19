import {
  Activity,
  ArrowLeftRight,
  ReceiptIcon,
  Home,
  LayoutDashboard,
  Map,
  LogOutIcon,
  Settings,
} from "lucide-react";

// =========================
// LANDING PAGE NAVIGATION
// =========================

export const navItems = [
  { label: "Products", href: "#feature" },
  { label: "Solutions", href: "#feature" },
  { label: "Developers", href: "#footer" },
];

export const navButtons = [
  {
    label: "Sign in",
    href: "/dashboard",
  },
  {
    label: "Patner With Us",
    href: "#",
  },
];

// =========================
// DASHBOARD SIDEBAR
// =========================

export const mainNavItems = [
  {
    title: "Overview",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Transactions",
    url: "/dashboard/transactions",
    icon: ReceiptIcon,
  },
  {
    title: "Terminals",
    url: "/dashboard/terminals",
    icon: Map,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];

export const bottomNavItems = [
  {
    title: "Sign Out",
    url: "/",
    icon: LogOutIcon,
  },
];

// =========================
// OVERVIEW / DASHBOARD
// =========================

export const dashboardStats = [
  {
    label: "TODAY'S SALES",
    value: "₦2,450,000.00",
    description: "+12.5% vs yesterday",
    type: "positive",
  },
  {
    label: "SUCCESSFUL TAPS",
    value: "99.6%",
    description: "45,210 Total Taps",
    type: "positive",
  },
  {
    label: "ACTIVE TERMINALS",
    value: "124/128",
    description: "4 Offline - Action Required",
    type: "negative",
  },
];

export const reconciliationTransactions = [
  {
    time: "14:32",
    terminalId: "TL-4892-A",
    route: "Oshodi → CMS",
    amount: "₦2,500",
    status: "SUCCESS",
  },
  {
    time: "14:29",
    terminalId: "TL-3318-B",
    route: "Ikeja → Yaba",
    amount: "₦1,500",
    status: "SUCCESS",
  },
  {
    time: "14:25",
    terminalId: "TL-2888-C",
    route: "Unassigned",
    amount: "₦0",
    status: "FAILED",
  },
];

// =========================
// TERMINAL MANAGEMENT
// =========================

export const terminalStats = [
  {
    label: "TOTAL TERMINALS",
    value: "128",
    type: "total",
  },
  {
    label: "ONLINE",
    value: "124",
    type: "online",
  },
  {
    label: "OFFLINE ACTION REQUIRED",
    value: "4",
    type: "offline",
  },
  {
    label: "BATTERY WARNING < 20%",
    value: "12",
    type: "battery",
  },
];

export const terminals = [
  {
    id: "TL-4092-A",
    status: "ONLINE",
    assignedRoute: "Oshodi → CMS",
    assignedVehicle: "LBS-042",
    lastTransaction: "2 min ago",
    battery: "84%",
    network: "4G",
  },
  {
    id: "TL-3110-B",
    status: "OFFLINE",
    assignedRoute: "Ikeja → Yaba",
    assignedVehicle: "LBS-018",
    lastTransaction: "4 hrs ago",
    battery: "0%",
    network: "DISC",
  },
  {
    id: "TL-2088-C",
    status: "DISABLED",
    assignedRoute: "Unassigned",
    assignedVehicle: "N/A",
    lastTransaction: "--",
    battery: "--",
    network: "--",
  },
];

// =========================
// TERMINAL DETAILS
// =========================

export const terminalDetails = {
  id: "TL-4092-A",
  status: "ONLINE",
  model: "Tapline Pro V2",

  technicalSpecifications: {
    serialNumber: "SN-88349-XYZ",
    firmwareVersion: "v2.4.1-stable",
    lastSync: "Oct 24, 14:32 WAT",
    ipAddress: "192.168.1.104",
  },

  assignment: {
    assignedRoute: "Oshodi → CMS",
    vehiclePlate: "LBS-042",
  },
};

// =========================
// TRANSACTIONS
// =========================

export type TransactionStatus =
  | "Successful"
  | "Failed"
  | "Reversed"
  | "Pending";

export interface Transaction {
  id: string;
  time: string;
  terminal: string;
  route: string;
  amount: number;
  status: TransactionStatus;
  terminalStatus: "online" | "offline";
}

export const transactions: Transaction[] = [
  {
    id: "TX-99824-A",
    time: "10:42:15",
    terminal: "TL-8921",
    route: "Oshodi - CMS",
    amount: 700,
    status: "Successful",
    terminalStatus: "online",
  },
  {
    id: "TX-99823-B",
    time: "10:41:59",
    terminal: "TL-8944",
    route: "Ikeja - Yaba",
    amount: 500,
    status: "Successful",
    terminalStatus: "online",
  },
  {
    id: "TX-99822-F",
    time: "10:41:30",
    terminal: "TL-7712",
    route: "Lekki - Ajah",
    amount: 850,
    status: "Failed",
    terminalStatus: "offline",
  },
  {
    id: "TX-99821-R",
    time: "10:40:12",
    terminal: "TL-8921",
    route: "Oshodi - CMS",
    amount: 700,
    status: "Reversed",
    terminalStatus: "online",
  },
  {
    id: "TX-99820-A",
    time: "10:39:45",
    terminal: "TL-9102",
    route: "Berger - CMS",
    amount: 900,
    status: "Successful",
    terminalStatus: "online",
  },
  {
    id: "TX-99819-P",
    time: "10:38:22",
    terminal: "TL-8944",
    route: "Ikeja - Yaba",
    amount: 500,
    status: "Pending",
    terminalStatus: "online",
  },
  {
    id: "TX-99818-A",
    time: "10:37:10",
    terminal: "TL-8921",
    route: "Oshodi - CMS",
    amount: 700,
    status: "Successful",
    terminalStatus: "online",
  },
  {
    id: "TX-99817-A",
    time: "10:35:05",
    terminal: "TL-7712",
    route: "Lekki - Ajah",
    amount: 850,
    status: "Successful",
    terminalStatus: "offline",
  },
];

// =========================
// SETTINGS
// =========================

export const settingsTabs = [
  {
    id: "profile",
    label: "Business Profile",
  },
  {
    id: "settlements",
    label: "Settlements",
  },
  {
    id: "notifications",
    label: "Notifications",
  },
  {
    id: "team",
    label: "Team",
  },
  {
    id: "security",
    label: "Security",
  },
];

export const merchantProfile = {
  businessName: "Lagos Bus Service",
  merchantId: "LBS-001",
  email: "ops@lagosbus.ng",
  phone: "+234 800 123 4567",
};

export const notificationPreferences = [
  {
    id: "payment-alerts",
    title: "Payment Alerts",
    description: "Get notified for every successful tap",
    enabled: true,
  },
  {
    id: "terminal-offline",
    title: "Terminal Offline",
    description: "Alert when a terminal loses connection",
    enabled: true,
  },
  {
    id: "security-alerts",
    title: "Security Alerts",
    description: "Critical account and login notifications",
    enabled: true,
    disabled: true,
  },
];

export const teamMembers = [
  {
    id: 1,
    name: "John Doe",
    role: "Manager",
    status: "Active",
  },
  {
    id: 2,
    name: "Jane Doe",
    role: "Finance",
    status: "Active",
  },
];

export const settlementSettings = {
  settlementAccount: "Lagos Bus Service",
  accountNumber: "**** **** 4921",
  bank: "Merchant Settlement Account",
  settlementCycle: "Daily",
};

export const securitySettings = {
  twoFactorAuthentication: true,
  loginNotifications: true,
  sessionTimeout: "30 minutes",
};