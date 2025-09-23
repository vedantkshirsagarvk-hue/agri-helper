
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
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import { useDashboard } from "@/hooks/use-dashboard-actions";
import {
  LayoutDashboard,
  ShoppingCart,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Bot,
  ScanEye,
  BarChart,
} from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/theme-toggle";
import { Logo } from "@/components/logo";

const NAV_ITEMS = [
  { href: "/store", icon: ShoppingCart, label: "store" },
];

const DASHBOARD_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard, label: "dashboard" },
  { href: "/dashboard#weather", icon: Cloud, label: 'weather' },
  { href: "/dashboard#market-prices", icon: BarChart, label: 'marketPrices' },
];

const ACTION_ITEMS = [
    { id: 'ai-assistant', icon: Bot, label: 'chatbot' },
    { id: 'diagnose-crop', icon: ScanEye, label: 'pestDetector' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { openChatbot, openPestDetector } = useDashboard();

  const handleActionClick = (id: string) => {
    if (id === 'ai-assistant') openChatbot();
    if (id === 'diagnose-crop') openPestDetector();
  }

  const renderTooltip = (item: {label: string}, children: React.ReactNode) => {
    if (isCollapsed) {
      return (
         <TooltipProvider>
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>{children}</TooltipTrigger>
            <TooltipContent side="right">{t(item.label as any)}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )
    }
    return children;
  }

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

      <nav className="flex flex-col gap-1 p-2">
        {/* Dashboard Items */}
        {DASHBOARD_ITEMS.map((item) => (
           <div key={item.href}>
            {renderTooltip(item,
              <a href={item.href}>
                <Button
                  variant={pathname === item.href ? "secondary" : "ghost"}
                  className="w-full justify-start"
                >
                  <item.icon className="h-5 w-5" />
                  <span className={cn("ml-4", isCollapsed && "hidden")}>
                    {t(item.label as any)}
                  </span>
                </Button>
              </a>
            )}
          </div>
        ))}
        {ACTION_ITEMS.map((item) => (
             <div key={item.id}>
              {renderTooltip(item,
                <Button variant="ghost" className="w-full justify-start" onClick={() => handleActionClick(item.id)}>
                  <item.icon className="h-5 w-5" />
                   <span className={cn("ml-4", isCollapsed && "hidden")}>
                    {t(item.label as any)}
                  </span>
                </Button>
              )}
            </div>
        ))}
        
        <Separator className={cn("my-2", isCollapsed && "mx-auto w-12")} />

        {/* Other Nav Items */}
        {NAV_ITEMS.map((item) => (
          <div key={item.href}>
            {renderTooltip(item,
              <a href={item.href}>
                <Button
                  variant={pathname === item.href ? "secondary" : "ghost"}
                  className="w-full justify-start"
                >
                  <item.icon className="h-5 w-5" />
                  <span className={cn("ml-4", isCollapsed && "hidden")}>
                    {t(item.label as any)}
                  </span>
                </Button>
              </a>
            )}
          </div>
        ))}
      </nav>

      {/* Footer Items */}
      <div className="mt-auto p-2">
        <div className="flex flex-col gap-1">
          <ThemeToggle isCollapsed={isCollapsed} />
          {renderTooltip({label: 'settings'},
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="h-5 w-5" />
              <span className={cn("ml-4", isCollapsed && "hidden")}>
                {t("settings")}
              </span>
            </Button>
          )}
          {renderTooltip({label: 'logout'},
            <a href="/">
              <Button variant="ghost" className="w-full justify-start">
                <LogOut className="h-5 w-5" />
                <span className={cn("ml-4", isCollapsed && "hidden")}>
                  {t("logout")}
                </span>
              </Button>
            </a>
          )}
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
