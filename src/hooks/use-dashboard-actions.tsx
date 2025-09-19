"use client";

import React, { createContext, useContext } from 'react';

interface DashboardActions {
  openChatbot: () => void;
  openPestDetector: () => void;
}

const DashboardActionContext = createContext<DashboardActions | undefined>(undefined);

export const useDashboardActions = () => {
  const context = useContext(DashboardActionContext);
  if (!context) {
    throw new Error('useDashboardActions must be used within a DashboardActionProvider');
  }
  return context;
};

interface DashboardActionProviderProps extends DashboardActions {
  children: React.ReactNode;
}

export const DashboardActionProvider: React.FC<DashboardActionProviderProps> = ({ children, openChatbot, openPestDetector }) => {
  return (
    <DashboardActionContext.Provider value={{ openChatbot, openPestDetector }}>
      {children}
    </DashboardActionContext.Provider>
  );
};
    