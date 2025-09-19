"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Logo } from "./logo";
import { MapPin, Globe, User, LogOut, Languages } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { useLocation } from "@/hooks/use-location";
import locationData from "@/lib/india-locations.json";

export default function Header() {
  const { t, setLanguage, language } = useTranslation();
  const { location, setLocation } = useLocation();
  const [isLocationModalOpen, setIsLocationModalOpen] = React.useState(false);
  const [selectedState, setSelectedState] = React.useState<string | null>(location?.state || null);
  const [selectedDistrict, setSelectedDistrict] = React.useState<string | null>(location?.district || null);

  const districts = selectedState
    ? locationData.states.find((s) => s.name === selectedState)?.districts || []
    : [];

  React.useEffect(() => {
    if (location) {
      setSelectedState(location.state);
      setSelectedDistrict(location.district);
    }
  }, [location]);
  
  React.useEffect(() => {
    // Open the modal if no location is set
    if (!location) {
      setIsLocationModalOpen(true);
    }
  }, [location]);

  const handleStateChange = (state: string) => {
    setSelectedState(state);
    setSelectedDistrict(null);
  };
  
  const handleSaveLocation = () => {
    if (selectedState && selectedDistrict) {
      setLocation({ state: selectedState, district: selectedDistrict });
      setIsLocationModalOpen(false);
    }
  };

  const handleLanguageChange = (lang: string) => {
    if (lang === "en" || lang === "hi" || lang === "mr") {
      setLanguage(lang);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="md:hidden" />
          <div className="hidden md:block">
            <Logo />
          </div>
        </div>
        <div className="flex items-center gap-2">
           <Button
            variant="ghost"
            className="flex items-center gap-2"
            onClick={() => setIsLocationModalOpen(true)}
          >
            <MapPin size={16} />
            <span className="hidden sm:inline">{location ? `${location.district}, ${location.state}` : t('selectLocation')}</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Languages />
                <span className="sr-only">Change language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t('language')}</DropdownMenuLabel>
              <DropdownMenuItem onSelect={() => handleLanguageChange('en')} disabled={language === 'en'}>English</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleLanguageChange('hi')} disabled={language === 'hi'}>हिन्दी</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleLanguageChange('mr')} disabled={language === 'mr'}>मराठी</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <User />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t('profile')}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>{t('settings')}</DropdownMenuItem>
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>{t('logout')}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <Dialog open={isLocationModalOpen} onOpenChange={setIsLocationModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('selectLocation')}</DialogTitle>
            <DialogDescription>
              {t('selectLocationDescription')}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Select onValueChange={handleStateChange} value={selectedState || ""}>
                <SelectTrigger className="col-span-4">
                  <SelectValue placeholder={t('selectState')} />
                </SelectTrigger>
                <SelectContent>
                  {locationData.states.map((s) => (
                    <SelectItem key={s.name} value={s.name}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Select
                onValueChange={setSelectedDistrict}
                value={selectedDistrict || ""}
                disabled={!selectedState}
              >
                <SelectTrigger className="col-span-4">
                  <SelectValue placeholder={t('selectDistrict')} />
                </SelectTrigger>
                <SelectContent>
                  {districts.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSaveLocation} disabled={!selectedDistrict}>
              {t('save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
