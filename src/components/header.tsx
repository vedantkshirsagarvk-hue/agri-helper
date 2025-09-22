
"use client";

import { LanguageSelector } from "@/components/language-selector";
import { LocationSelector } from "@/components/location-selector";
import { useLocation } from "@/hooks/use-location";
import { useTranslation } from "@/hooks/use-translation";
import { PanelLeft } from 'lucide-react';
import { Button } from './ui/button';

export default function Header() {
  const { t } = useTranslation();
  const { location } = useLocation();

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
      <div className="flex items-center gap-2">
         <Button size="icon" variant="outline" className="sm:hidden">
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
        </Button>
        <div className="flex flex-col items-start">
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
