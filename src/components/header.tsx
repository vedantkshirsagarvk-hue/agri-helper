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
import { MapPin, User, LogOut, Languages, LocateFixed, Loader2 } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { useLocation } from "@/hooks/use-location";
import locationData from "@/lib/india-locations.json";
import { useToast } from "@/hooks/use-toast";

export default function Header() {
  const { t, setLanguage, language } = useTranslation();
  const { location, setLocation } = useLocation();
  const { toast } = useToast();
  const [isLocationModalOpen, setIsLocationModalOpen] = React.useState(false);
  const [isDetecting, setIsDetecting] = React.useState(false);
  const [selectedState, setSelectedState] = React.useState<string | null>(location?.state || null);
  const [selectedDistrict, setSelectedDistrict] = React.useState<string | null>(location?.district || null);

  const districts = selectedState
    ? locationData.states.find((s) => s.name === selectedState)?.districts || []
    : [];

  React.useEffect(() => {
    if (location) {
      setSelectedState(location.state);
      setSelectedDistrict(location.district);
    } else {
      // If no location is set, open the modal.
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

  const handleAutoDetect = () => {
    setIsDetecting(true);
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: "Geolocation is not supported by your browser.",
      });
      setIsDetecting(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=en`
          );
          const data = await response.json();
          
          if (data.address && data.address.country_code === 'in') {
            const detectedState = data.address.state;
            const detectedDistrict = data.address.state_district || data.address.county;

            const foundState = locationData.states.find(s => s.name.toLowerCase() === detectedState.toLowerCase());

            if (foundState) {
              const districtName = detectedDistrict.replace(/ district/i, '').trim();
              const foundDistrict = foundState.districts.find(d => d.toLowerCase() === districtName.toLowerCase());

              if (foundDistrict) {
                setLocation({ state: foundState.name, district: foundDistrict });
                setIsLocationModalOpen(false);
                toast({ title: "Location detected successfully!" });
              } else {
                toast({ variant: "destructive", title: `Could not find a matching district for "${districtName}".`});
              }
            } else {
              toast({ variant: "destructive", title: `Could not find a matching state for "${detectedState}".`});
            }
          } else {
            toast({ variant: "destructive", title: "Could not determine a location in India."});
          }

        } catch (error) {
          console.error("Reverse geocoding error:", error);
          toast({ variant: "destructive", title: "Failed to determine your location." });
        } finally {
          setIsDetecting(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        toast({
          variant: "destructive",
          title: "Could not access your location.",
          description: "Please ensure location services are enabled and permissions are granted.",
        });
        setIsDetecting(false);
      }
    );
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

      <Dialog open={isLocationModalOpen} onOpenChange={(isOpen) => { if (location || !isOpen) setIsLocationModalOpen(isOpen)}}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('selectLocation')}</DialogTitle>
            <DialogDescription>
              {t('selectLocationDescription')}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Button variant="outline" onClick={handleAutoDetect} disabled={isDetecting}>
              {isDetecting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <LocateFixed className="mr-2 h-4 w-4" />
              )}
              {t('autoDetectLocation')}
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or manually
                </span>
              </div>
            </div>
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
