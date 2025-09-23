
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
  { href: "/dashboard", icon: LayoutDashboard, label: "dashboard" },
  { href: "/store", icon: ShoppingCart, label: "store" },
];


const ACTION_ITEMS = [
    { id: 'market-prices', icon: BarChart, label: 'marketPrices', href: '/dashboard#market-prices' },
    { id: 'ai-assistant', icon: Bot, label: 'chatbot' },
    { id: 'diagnose-crop', icon: ScanEye, label: 'pestDetector' },
];

interface SidebarProps {
  isSheet?: boolean;
}

export default function Sidebar({ isSheet = false }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { openChatbot, openPestDetector } = useDashboard();

  const handleActionClick = (id: string) => {
    if (id === 'ai-assistant') openChatbot();
    if (id === 'diagnose-crop') openPestDetector();
  }

  const renderTooltip = (item: {label: string}, children: React.ReactNode) => {
    if (isCollapsed && !isSheet) {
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
  
  const collapsible = isCollapsed && !isSheet;

  return (
    <aside
      className={cn(
        "flex-col border-r bg-primary text-primary-foreground transition-all duration-300",
        isSheet ? "flex h-full" : "hidden sm:flex",
        collapsible ? "w-16" : "w-64",
      )}
      data-collapsible={collapsible ? 'icon' : 'full'}
    >
      <div className={cn("flex h-16 items-center border-b border-primary-foreground/20", collapsible ? 'justify-center' : 'px-6')}>
          <a href="/dashboard">
            <Logo isCollapsed={collapsible} />
          </a>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <nav className="flex flex-col gap-1 p-2">
            {NAV_ITEMS.map((item) => (
            <div key={item.href}>
                {renderTooltip(item,
                <a href={item.href}>
                    <Button
                    variant={pathname === item.href ? "secondary" : "ghost"}
                    className={cn("w-full justify-start", pathname === item.href ? "bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/25" : "hover:bg-primary-foreground/10 text-primary-foreground/80 hover:text-primary-foreground")}
                    >
                    <item.icon className="h-5 w-5" />
                    <span className={cn("ml-4", collapsible && "hidden")}>
                        {t(item.label as any)}
                    </span>
                    </Button>
                </a>
                )}
            </div>
            ))}
            
            <Separator className={cn("my-2 bg-primary-foreground/20", collapsible && "mx-auto w-12")} />

            {ACTION_ITEMS.map((item) => (
                <div key={item.id}>
                {renderTooltip(item,
                    item.href ? (
                      <a href={item.href}>
                        <Button variant="ghost" className={cn("w-full justify-start hover:bg-primary-foreground/10 text-primary-foreground/80 hover:text-primary-foreground")}>
                          <item.icon className="h-5 w-5" />
                          <span className={cn("ml-4", collapsible && "hidden")}>
                              {t(item.label as any)}
                          </span>
                        </Button>
                      </a>
                    ) : (
                      <Button variant="ghost" className={cn("w-full justify-start hover:bg-primary-foreground/10 text-primary-foreground/80 hover:text-primary-foreground")} onClick={() => handleActionClick(item.id)}>
                        <item.icon className="h-5 w-5" />
                        <span className={cn("ml-4", collapsible && "hidden")}>
                            {t(item.label as any)}
                        </span>
                      </Button>
                    )
                )}
                </div>
            ))}
        </nav>
      </div>


      {/* Footer Items */}
      <div className="mt-auto p-2">
        <div className="flex flex-col gap-1">
          <ThemeToggle isCollapsed={collapsible} />
          {renderTooltip({label: 'settings'},
            <Button variant="ghost" className={cn("w-full justify-start hover:bg-primary-foreground/10 text-primary-foreground/80 hover:text-primary-foreground")}>
              <Settings className="h-5 w-5" />
              <span className={cn("ml-4", collapsible && "hidden")}>
                {t("settings")}
              </span>
            </Button>
          )}
          {renderTooltip({label: 'logout'},
            <a href="/">
              <Button variant="ghost" className={cn("w-full justify-start hover:bg-primary-foreground/10 text-primary-foreground/80 hover:text-primary-foreground")}>
                <LogOut className="h-5 w-5" />
                <span className={cn("ml-4", collapsible && "hidden")}>
                  {t("logout")}
                </span>
              </Button>
            </a>
          )}
        </div>
      </div>

       {!isSheet && (
         <div className="p-2 border-t border-primary-foreground/20">
            <Button variant="ghost" size="icon" className="w-full hover:bg-primary-foreground/10 text-primary-foreground/80 hover:text-primary-foreground" onClick={() => setIsCollapsed(!isCollapsed)}>
                {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </Button>
        </div>
       )}
    </aside>
  );
}
