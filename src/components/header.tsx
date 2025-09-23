
"use client";

import { LanguageSelector } from "@/components/language-selector";
import { LocationSelector } from "@/components/location-selector";
import { useLocation } from "@/hooks/use-location";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "./ui/button";
import { PanelLeftOpen } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import Sidebar from "./sidebar";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";


export default function Header() {
  const { t } = useTranslation();
  const { location } = useLocation();
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
       <div className="flex items-center gap-4">
        <Sheet>
            <SheetTrigger asChild>
            <Button size="icon" variant="outline" className="sm:hidden">
                <PanelLeftOpen className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
            </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
              <Sidebar isSheet={true} />
            </SheetContent>
        </Sheet>
        
        <div className={cn("hidden sm:block", isMobile && "hidden")}>
            <h1 className="font-semibold text-lg truncate max-w-[250px]">
                {location ? `${location.district}, ${location.state}` : t('dashboard')}
            </h1>
        </div>
       </div>


      <div className="flex items-center gap-2 sm:gap-4">
        <LocationSelector />
        <LanguageSelector />
      </div>
    </header>
  );
}
