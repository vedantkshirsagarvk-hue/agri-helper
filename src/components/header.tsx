
"use client";

import { LanguageSelector } from "@/components/language-selector";
import { LocationSelector } from "@/components/location-selector";
import { useLocation } from "@/hooks/use-location";
import { useTranslation } from "@/hooks/use-translation";

export default function Header() {
  const { t } = useTranslation();
  const { location } = useLocation();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
      <div>
        <h1 className="font-semibold text-lg">{t('dashboard')}</h1>
        {location && <p className="text-xs text-muted-foreground">{`${location.district}, ${location.state}`}</p>}
      </div>

      <div className="flex items-center gap-4">
        <LocationSelector />
        <LanguageSelector />
      </div>
    </header>
  );
}
