import { BriefcaseBusiness, LayoutDashboard, ListChecks, Settings, UsersRound } from "lucide-react";

export const navigation = [
  { href: "/dashboard", label: "Обзор", icon: LayoutDashboard },
  { href: "/contacts", label: "Контакты", icon: UsersRound },
  { href: "/deals", label: "Сделки", icon: BriefcaseBusiness },
  { href: "/tasks", label: "Задачи", icon: ListChecks },
  { href: "/settings", label: "Настройки", icon: Settings },
] as const;

export function isSectionActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
