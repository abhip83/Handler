import {
  ClipboardCheck,
  Gauge,
  History,
  Inbox,
  Settings,
  Workflow,
} from "lucide-react";
import type { NavigationItem } from "@/types/navigation";

export const primaryNavigation: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: Gauge,
  },
  {
    title: "Emails",
    href: "/emails",
    icon: Inbox,
  },
  {
    title: "Workflows",
    href: "/workflows",
    icon: Workflow,
  },
  {
    title: "Tasks",
    href: "/tasks",
    icon: ClipboardCheck,
  },
  {
    title: "Audit Logs",
    href: "/audit-logs",
    icon: History,
  },
];

export const secondaryNavigation: NavigationItem[] = [
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];
