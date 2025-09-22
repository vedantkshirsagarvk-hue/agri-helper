
"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import {
  LayoutDashboard,
  ShoppingCart,
  Settings,
  LogOut,
} from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
import { Logo } from "@/components/logo";

const NAV_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard },
  { href: "/store", icon: ShoppingCart },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <aside className="hidden w-16 flex-col border-r bg-background sm:flex">
      <div className="flex h-16 items-center justify-center border-b">
        <a href="/dashboard">
          <Logo />
        </a>
      </div>
      <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
              pathname === item.href &&
                "bg-accent text-accent-foreground"
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="sr-only">{item.href.slice(1)}</span>
          </a>
        ))}
      </nav>
      <div className="mt-auto flex flex-col items-center gap-4 p-2">
        <div className="mt-auto flex flex-col items-center gap-4">
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Settings className="h-5 w-5" />
                <span className="sr-only">{t("settings")}</span>
            </Button>
             <a href="/" className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8">
                <LogOut className="h-5 w-5" />
                <span className="sr-only">{t("logout")}</span>
            </a>
        </div>
      </div>
    </aside>
  );
}
