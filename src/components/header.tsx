"use client";

import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Logo } from "./logo";
import { SidebarTrigger } from "./ui/sidebar";
import { Globe, User, MapPin, LocateFixed, Loader2 } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import locationData from "@/lib/india-locations.json";
import { useLocation } from "@/hooks/use-location";
import { useToast } from "@/hooks/use-toast";


export default function Header() {
  const { language, setLanguage, t } = useTranslation();
  const { location, setLocation } = useLocation();
  const { toast } = useToast();
  const [isLocationModalOpen, setIsLocationModalOpen] = React.useState(false);
  const [isLocating, setIsLocating] = React.useState(false);

  const [selectedState, setSelectedState] = React.useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = React.useState<string>("");

  const handleLocationSave = () => {
    if (selectedState && selectedDistrict) {
      setLocation({ state: selectedState, district: selectedDistrict });
      setIsLocationModalOpen(false);
    }
  };

  const handleAutoSelect = () => {
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await response.json();

          if (data && data.address) {
            const state = data.address.state;
            const district = data.address.state_district || data.address.county || data.address.city;

             // Normalize district name
            const normalizedDistrict = district.replace(/ district$/i, '').trim();

            const stateExists = locationData.states.find(s => s.name === state);
            if (stateExists && stateExists.districts.includes(normalizedDistrict)) {
              const newLocation = { state, district: normalizedDistrict };
              setLocation(newLocation);
              setSelectedState(newLocation.state);
              setSelectedDistrict(newLocation.district);
              toast({
                title: t('locationSet'),
                description: `${newLocation.district}, ${newLocation.state}`,
              });
            } else {
               throw new Error("Location not supported");
            }
          } else {
            throw new Error("Could not geocode location");
          }
        } catch (error) {
           console.error("Geolocation error:", error);
            toast({
              variant: "destructive",
              title: t('locationError'),
              description: t('locationErrorDescription'),
            });
        } finally {
            setIsLocating(false);
            setIsLocationModalOpen(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        toast({
          variant: "destructive",
          title: t('locationError'),
          description: t('locationErrorDescription'),
        });
        setIsLocating(false);
      },
      { timeout: 10000 }
    );
  };

  const districts = selectedState
    ? locationData.states.find((s) => s.name === selectedState)?.districts || []
    : [];

  React.useEffect(() => {
    if(location) {
      setSelectedState(location.state);
      setSelectedDistrict(location.district);
    } else {
        setSelectedState("");
        setSelectedDistrict("");
    }
  }, [location, isLocationModalOpen]);

  React.useEffect(() => {
    // Reset district when state changes
    setSelectedDistrict("");
  }, [selectedState]);


  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <div className="hidden md:block">
          <Logo />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => setIsLocationModalOpen(true)} className="gap-1.5">
          <MapPin className="h-4 w-4" />
          <span className="hidden sm:inline">{location ? `${location.district}, ${location.state}` : t('selectLocation')}</span>
          <span className="sm:hidden">{location ? `${location.district}` : t('selectLocation')}</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Globe className="h-5 w-5" />
              <span className="sr-only">{t("language")}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{t("language")}</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={language}
              onValueChange={(value) => setLanguage(value as "en" | "hi" | "mr")}
            >
              <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="hi">हिंदी</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="mr">मराठी</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://picsum.photos/seed/avatar/100/100" alt="User avatar" />
                <AvatarFallback>
                  <User />
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{t("profile")}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>{t("settings")}</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>{t("logout")}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Dialog open={isLocationModalOpen} onOpenChange={setIsLocationModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{t('selectLocation')}</DialogTitle>
            <DialogDescription>
              {t('selectLocationDescription')}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Button variant="outline" onClick={handleAutoSelect} disabled={isLocating}>
              {isLocating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LocateFixed className="mr-2 h-4 w-4" />}
              {t('autoSelectLocation')}
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  {t('orManuallySelect')}
                </span>
              </div>
            </div>
            <div className="grid gap-2">
              <Select onValueChange={setSelectedState} value={selectedState}>
                <SelectTrigger>
                  <SelectValue placeholder={t('selectState')} />
                </SelectTrigger>
                <SelectContent>
                  {locationData.states.map((state) => (
                    <SelectItem key={state.name} value={state.name}>
                      {state.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Select onValueChange={setSelectedDistrict} value={selectedDistrict} disabled={!selectedState}>
                <SelectTrigger>
                  <SelectValue placeholder={t('selectDistrict')} />
                </Trigger>
                <SelectContent>
                  {districts.map((district) => (
                    <SelectItem key={district} value={district}>
                      {district}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" onClick={handleLocationSave} disabled={!selectedState || !selectedDistrict}>{t('save')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
}
    