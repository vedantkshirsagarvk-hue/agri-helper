
"use client";

import { LanguageSelector } from "@/components/language-selector";
import { LocationSelector } from "@/components/location-selector";
import { useLocation } from "@/hooks/use-location";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "./ui/button";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import Sidebar from "./sidebar";
import { Logo } from "./logo";

export default function Header() {
  const { t } = useTranslation();
  const { location } = useLocation();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
       <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <PanelLeftOpen className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <a href="/dashboard" className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base">
              <Logo />
              <span className="sr-only">Crop Advisor</span>
            </a>
            <a href="/dashboard" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
              Dashboard
            </a>
            <a href="/store" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
              Store
            </a>
          </nav>
        </SheetContent>
      </Sheet>
      
      <div className="hidden sm:block">
        <h1 className="font-semibold text-lg">{location ? `${location.district}, ${location.state}` : t('dashboard')}</h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <LocationSelector />
        <LanguageSelector />
      </div>
    </header>
  );
}
