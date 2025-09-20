"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface Location {
  state: string;
  district: string;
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
  const [location, setLocation] = useState<Location | null>(() => {
    if (typeof window === 'undefined') {
      return null;
    }
    try {
      const item = window.localStorage.getItem(LOCATION_STORAGE_KEY);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error("Failed to parse location from localStorage", error);
      return null;
    }
  });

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

  return (
    <LocationContext.Provider value={{ location, setLocation: handleSetLocation }}>
      {children}
    </LocationContext.Provider>
  );
};
