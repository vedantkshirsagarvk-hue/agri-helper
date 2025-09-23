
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/theme-toggle";
import { Logo } from "@/components/logo";

const NAV_ITEMS = [
  { href: "/store", icon: ShoppingCart, label: "store" },
];

const ACTION_ITEMS = [
    { id: 'ai-assistant', icon: Bot, label: 'chatbot' },
    { id: 'diagnose-crop', icon: ScanEye, label: 'pestDetector' },
];

const ANCHOR_ITEMS = [
    { href: "/dashboard#weather", icon: Cloud, label: 'weather' },
    { href: "/dashboard#market-prices", icon: BarChart, label: 'marketPrices' },
]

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
        {/* Dashboard Accordion */}
        <Accordion type="single" collapsible defaultValue="dashboard" className="w-full border-none">
           <AccordionItem value="dashboard" className="border-none">
            {renderTooltip({label: 'dashboard'},
              <a href="/dashboard" className={cn(isCollapsed && 'w-full flex justify-center')}>
                <AccordionTrigger 
                  className={cn(
                    "py-2 px-3 rounded-md text-base font-medium hover:no-underline",
                    pathname === '/dashboard' ? 'bg-secondary' : 'hover:bg-muted/50',
                    isCollapsed ? 'w-auto justify-center' : 'justify-start'
                  )}
                >
                  <LayoutDashboard className="h-5 w-5" />
                  <span className={cn("ml-4", isCollapsed && "hidden")}>{t('dashboard')}</span>
                  {!isCollapsed && <ChevronDown className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200" />}
                </AccordionTrigger>
              </a>
            )}
            <AccordionContent className={cn("pt-1", isCollapsed && "hidden")}>
              <div className="flex flex-col gap-1 pl-6">
                {ANCHOR_ITEMS.map((item) => (
                  <a href={item.href} key={item.href}>
                    <Button variant="ghost" className="w-full justify-start">
                      <item.icon className="h-5 w-5 mr-3" />
                      {t(item.label as any)}
                    </Button>
                  </a>
                ))}
                {ACTION_ITEMS.map((item) => (
                    <Button variant="ghost" className="w-full justify-start" key={item.id} onClick={() => handleActionClick(item.id)}>
                      <item.icon className="h-5 w-5 mr-3" />
                      {t(item.label as any)}
                    </Button>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        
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
