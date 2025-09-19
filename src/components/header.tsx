
"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { LanguageSelector } from "@/components/language-selector";
import { LocationSelector } from "@/components/location-selector";
import { useLocation } from "@/hooks/use-location";
import { useTranslation } from "@/hooks/use-translation";

export default function Header() {
  const { t } = useTranslation();
  const { location } = useLocation();

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <div className="hidden flex-col items-start md:flex">
            <h1 className="font-headline text-lg font-semibold leading-none">{t('dashboard')}</h1>
            {location && <p className="text-xs text-muted-foreground">{`${location.district}, ${location.state}`}</p>}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <LocationSelector />
        <LanguageSelector />
      </div>
    </header>
  );
}
