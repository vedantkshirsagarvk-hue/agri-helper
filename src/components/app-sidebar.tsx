"use client";

import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Bot,
  ScanEye,
  LineChart,
  CloudSun,
  Settings,
} from "lucide-react";
import { Logo } from "./logo";
import { useTranslation } from "@/hooks/use-translation";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "dashboard" },
  { href: "#chatbot", icon: Bot, label: "chatbot" },
  { href: "#pest-detector", icon: ScanEye, label: "pestDetector" },
  { href: "#market-prices", icon: LineChart, label: "marketPrices" },
  { href: "#weather", icon: CloudSun, label: "weather" },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="h-12 flex items-center px-2">
            <Logo />
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                href={item.href}
                isActive={pathname === item.href}
                asChild
                tooltip={t(item.label as any)}
              >
                <a href={item.href}>
                  <item.icon />
                  <span>{t(item.label as any)}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" tooltip={t('settings')}>
              <Settings />
              <span>{t('settings')}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
