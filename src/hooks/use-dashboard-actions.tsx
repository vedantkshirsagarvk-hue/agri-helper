
"use client";

import React, { createContext, useContext, useState } from 'react';

interface DashboardActions {
  chatbotOpen: boolean;
  pestDetectorOpen: boolean;
  setChatbotOpen: (open: boolean) => void;
  setPestDetectorOpen: (open: boolean) => void;
  openChatbot: () => void;
  openPestDetector: () => void;
}

const DashboardContext = createContext<DashboardActions | undefined>(undefined);

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

interface DashboardProviderProps {
  children: React.ReactNode;
}

export const DashboardProvider: React.FC<DashboardProviderProps> = ({ children }) => {
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [pestDetectorOpen, setPestDetectorOpen] = useState(false);

  const openChatbot = () => setChatbotOpen(true);
  const openPestDetector = () => setPestDetectorOpen(true);

  const value = {
    chatbotOpen,
    pestDetectorOpen,
    setChatbotOpen,
    setPestDetectorOpen,
    openChatbot,
    openPestDetector
  }

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
