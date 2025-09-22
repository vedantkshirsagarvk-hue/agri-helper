
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { reverseGeocode } from '@/ai/flows/reverse-geocode-flow';

export interface Location {
  state: string;
  district: string;
  latitude: number | null;
  longitude: number | null;
}

interface LocationContextType {
  location: Location | null;
  setLocation: (location: Location | null) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

const LOCATION_STORAGE_KEY = 'user-location';

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};

interface LocationProviderProps {
  children: ReactNode;
}

export const LocationProvider: React.FC<LocationProviderProps> = ({ children }) => {
  const [location, setLocation] = useState<Location | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const item = window.localStorage.getItem(LOCATION_STORAGE_KEY);
      if (item) {
        setLocation(JSON.parse(item));
      }
    } catch (error) {
      console.error("Failed to parse location from localStorage", error);
    }
  }, []);

  const handleSetLocation = (newLocation: Location | null) => {
    setLocation(newLocation);
    if (typeof window !== 'undefined') {
      if (newLocation) {
        window.localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(newLocation));
      } else {
        window.localStorage.removeItem(LOCATION_STORAGE_KEY);
      }
    }
  };
  
  const value = {
    location,
    setLocation: handleSetLocation,
  };

  if (!isMounted) {
    return (
      <LocationContext.Provider value={{ location: null, setLocation: () => {} }}>
        {children}
      </LocationContext.Provider>
    );
  }

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
};
