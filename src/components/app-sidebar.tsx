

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
  ShoppingBag,
  LogOut,
  LogIn,
} from "lucide-react";
import { Logo } from "./logo";
import { useTranslation } from "@/hooks/use-translation";
import { useDashboardActions } from "@/hooks/use-dashboard-actions";
import * as React from "react";
import { useRouter } from "next/navigation";
import ThemeToggle from "./theme-toggle";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "dashboard" },
  { href: "/", icon: LogIn, label: "loginPage" },
  { href: "/store", icon: ShoppingBag, label: "store" },
  { action: "openChatbot", icon: Bot, label: "chatbot" },
  { action: "openPestDetector", icon: ScanEye, label: "pestDetector" },
  { href: "#market-prices", icon: LineChart, label: "marketPrices" },
  { href: "#weather", icon: CloudSun, label: "weather" },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useTranslation();
  const { openChatbot, openPestDetector } = useDashboardActions();

  const handleAction = (action?: string) => {
    if (action === 'openChatbot') openChatbot();
    if (action === 'openPestDetector') openPestDetector();
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (pathname !== '/dashboard') {
        router.push('/dashboard');
        setTimeout(() => {
            const targetElement = document.getElementById(href.substring(1));
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    } else {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="h-14 flex items-center px-4 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2">
            <Logo />
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                href={item.href}
                onClick={item.action ? () => handleAction(item.action) : (item.href && item.href.startsWith('#')) ? (e: any) => handleScroll(e, item.href!) : undefined}
                isActive={pathname === item.href && !item.href?.startsWith('#')}
                asChild={!!item.href}
                tooltip={{ children: t(item.label as any), side: 'right' }}
                className="justify-start"
              >
                <a href={item.href} className="flex items-center gap-2">
                  <item.icon />
                  <span className="group-data-[collapsible=icon]:hidden">{t(item.label as any)}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 border-t flex flex-col items-center">
        <div className="pb-4 group-data-[collapsible=icon]:hidden">
             <ThemeToggle />
        </div>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                    tooltip={{ children: 'Settings', side: 'right' }}
                    className="justify-start"
                >
                    <Settings />
                    <span className="group-data-[collapsible=icon]:hidden">Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
           <SidebarMenuItem>
                <SidebarMenuButton
                    href="/"
                    tooltip={{ children: 'Logout', side: 'right' }}
                    className="justify-start"
                >
                    <LogOut />
                    <span className="group-data-[collapsible=icon]:hidden">Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
    
