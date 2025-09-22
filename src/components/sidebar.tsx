
"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useTranslation } from "@/hooks/use-translation";
import {
  LayoutDashboard,
  ShoppingCart,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/theme-toggle";
import { Logo } from "@/components/logo";

const NAV_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard },
  { href: "/store", icon: ShoppingCart },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden sm:flex flex-col border-r bg-background transition-all duration-300",
        isCollapsed ? "w-16" : "w-64"
      )}
      data-collapsible={isCollapsed ? 'icon' : 'full'}
    >
      <div className={cn("flex h-16 items-center border-b", isCollapsed ? 'justify-center' : 'px-6')}>
          <a href="/dashboard">
            <Logo />
          </a>
      </div>
      <nav className="flex flex-col gap-2 p-2">
        <TooltipProvider>
          {NAV_ITEMS.map((item) => (
            <Tooltip key={item.href} delayDuration={0}>
              <TooltipTrigger asChild>
                <a href={item.href}>
                  <Button
                    variant={pathname === item.href ? "secondary" : "ghost"}
                    className="w-full justify-start"
                  >
                    <item.icon className="h-5 w-5" />
                    <span className={cn("ml-4", isCollapsed && "hidden")}>
                      {t(item.href.slice(1) as any || 'dashboard')}
                    </span>
                    <span className="sr-only">{t(item.href.slice(1) as any || 'dashboard')}</span>
                  </Button>
                </a>
              </TooltipTrigger>
              {isCollapsed && (
                <TooltipContent side="right">
                  {t(item.href.slice(1) as any || 'dashboard')}
                </TooltipContent>
              )}
            </Tooltip>
          ))}
        </TooltipProvider>
      </nav>
      <div className="mt-auto p-2">
        <div className="flex flex-col gap-2">
          <ThemeToggle />
           <TooltipProvider>
            <Tooltip delayDuration={0}>
              <TooltipTrigger asChild>
                <Button variant="ghost" className="w-full justify-start">
                  <Settings className="h-5 w-5" />
                  <span className={cn("ml-4", isCollapsed && "hidden")}>
                    {t("settings")}
                  </span>
                  <span className="sr-only">{t("settings")}</span>
                </Button>
              </TooltipTrigger>
              {isCollapsed && (
                <TooltipContent side="right">{t("settings")}</TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
          <TooltipProvider>
            <Tooltip delayDuration={0}>
              <TooltipTrigger asChild>
                <a href="/">
                  <Button variant="ghost" className="w-full justify-start">
                    <LogOut className="h-5 w-5" />
                    <span className={cn("ml-4", isCollapsed && "hidden")}>
                      {t("logout")}
                    </span>
                    <span className="sr-only">{t("logout")}</span>
                  </Button>
                </a>
              </TooltipTrigger>
              {isCollapsed && (
                <TooltipContent side="right">{t("logout")}</TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
       <div className="p-2 border-t">
          <Button variant="ghost" size="icon" className="w-full" onClick={() => setIsCollapsed(!isCollapsed)}>
            {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </Button>
      </div>
    </aside>
  );
}
