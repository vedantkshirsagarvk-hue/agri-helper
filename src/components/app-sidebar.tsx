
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
  Store,
} from "lucide-react";
import { Logo } from "./logo";
import { useTranslation } from "@/hooks/use-translation";
import { useDashboardActions } from "@/hooks/use-dashboard-actions";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "dashboard" },
  { action: "openChatbot", icon: Bot, label: "chatbot" },
  { action: "openPestDetector", icon: ScanEye, label: "pestDetector" },
  { href: "#market-prices", icon: LineChart, label: "marketPrices" },
  { href: "#weather", icon: CloudSun, label: "weather" },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();
  const { openChatbot, openPestDetector } = useDashboardActions();

  const handleAction = (action?: string) => {
    if (action === 'openChatbot') openChatbot();
    if (action === 'openPestDetector') openPestDetector();
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="h-14 flex items-center px-4">
            <Logo />
        </div>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu className="flex-row justify-around">
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                href={item.href}
                onClick={item.action ? () => handleAction(item.action) : (item.href && item.href.startsWith('#')) ? (e: any) => handleScroll(e, item.href!) : undefined}
                isActive={pathname === item.href && !item.href?.startsWith('#')}
                asChild={!!item.href}
                tooltip={t(item.label as any)}
                className="flex-col h-auto"
              >
                <a href={item.href}>
                  <item.icon />
                  <span className="text-xs mt-1 group-data-[collapsible=icon]:hidden">{t(item.label as any)}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/store" tooltip={t('store')} className="transition-transform transform hover:scale-105" isActive={pathname === '/store'}>
              <Store />
              <span className="group-data-[collapsible=icon]:hidden">{t('store')}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" tooltip={t('settings')} className="transition-transform transform hover:scale-105">
              <Settings />
              <span className="group-data-[collapsible=icon]:hidden">{t('settings')}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
    