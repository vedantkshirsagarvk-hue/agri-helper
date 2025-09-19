
"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocation } from '@/hooks/use-location';
import { useTranslation } from '@/hooks/use-translation';
import { reverseGeocode } from '@/ai/flows/reverse-geocode-flow';
import { MapPin, Loader2 } from 'lucide-react';
import allLocations from '@/lib/india-locations.json';

type State = {
  name: string;
  districts: string[];
};

export default function Header(): JSX.Element {
  const { t } = useTranslation();
  const { location, setLocation } = useLocation();
  const [isLocationModalOpen, setIsLocationModalOpen] = useState<boolean>(false);
  const [isDetecting, setIsDetecting] = useState<boolean>(false);

  const [states] = useState<State[]>(allLocations.states);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [districts, setDistricts] = useState<string[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  useEffect(() => {
    if (selectedState) {
      const stateData = states.find((s) => s.name === selectedState);
      setDistricts(stateData ? stateData.districts : []);
      setSelectedDistrict(null);
    } else {
      setDistricts([]);
    }
  }, [selectedState, states]);
  
  useEffect(() => {
    if(location) {
      setSelectedState(location.state);
      setSelectedDistrict(location.district);
    }
  }, [location]);

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
        if(location) {
            setSelectedState(location.state);
            setSelectedDistrict(location.district);
        } else {
            setSelectedState(null);
            setSelectedDistrict(null);
        }
    }
    setIsLocationModalOpen(isOpen);
  };
  
  const handleDetectLocation = () => {
    setIsDetecting(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const result = await reverseGeocode({ latitude, longitude });
            setLocation(result);
            setIsLocationModalOpen(false);
          } catch (error) {
            console.error("Error reverse geocoding:", error);
          } finally {
            setIsDetecting(false);
          }
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsDetecting(false);
        }
      );
    } else {
      setIsDetecting(false);
    }
  };


  const handleSave = () => {
    if (selectedState && selectedDistrict) {
      setLocation({ state: selectedState, district: selectedDistrict });
      setIsLocationModalOpen(false);
    }
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b px-4 md:px-6">
       <div />
       <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">
          {location ? `${location.district}, ${location.state}` : t('selectLocation')}
        </span>
        <Button
          variant="outline"
          onClick={() => handleOpenChange(true)}
        >
          <MapPin className="mr-2 h-4 w-4" />
          {location ? "Change Location" : "Set Location"}
        </Button>
      </div>

      <Dialog open={isLocationModalOpen} onOpenChange={handleOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('selectLocation')}</DialogTitle>
            <DialogDescription>{t('selectLocationDescription')}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
                <Select value={selectedState || ''} onValueChange={setSelectedState}>
                    <SelectTrigger>
                        <SelectValue placeholder={t('selectState')} />
                    </SelectTrigger>
                    <SelectContent>
                        {states.map(s => <SelectItem key={s.name} value={s.name}>{s.name}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            {selectedState && (
                 <div className="space-y-2">
                    <Select value={selectedDistrict || ''} onValueChange={setSelectedDistrict} disabled={!selectedState}>
                        <SelectTrigger>
                            <SelectValue placeholder={t('selectDistrict')} />
                        </SelectTrigger>
                        <SelectContent>
                             {districts.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            )}
          </div>
          <DialogFooter className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Button variant="secondary" onClick={handleDetectLocation} disabled={isDetecting}>
              {isDetecting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Detecting...
                </>
              ) : (
                t('autoDetectLocation')
              )}
            </Button>
            <Button onClick={handleSave} disabled={!selectedDistrict || !selectedState}>
              {t('save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
}
