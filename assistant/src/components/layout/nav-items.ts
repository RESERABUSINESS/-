import type { ComponentType, SVGProps } from "react";
import { ChatIcon, HomeIcon } from "@/components/ui/icons";

export interface NavItem {
  href: "/" | "/chat";
  labelKey: "home" | "chat";
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const navItems: readonly NavItem[] = [
  { href: "/", labelKey: "home", icon: HomeIcon },
  { href: "/chat", labelKey: "chat", icon: ChatIcon },
];

export function isActivePath(pathname: string, href: NavItem["href"]): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
