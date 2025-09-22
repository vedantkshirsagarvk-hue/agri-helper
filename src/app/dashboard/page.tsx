"use client";

import * as React from "react";
import AppSidebar from "@/components/app-sidebar";
import Header from "@/components/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import WeatherCard from "@/components/dashboard/weather-card";
import MarketPricesCard from "@/components/dashboard/market-prices-card";
import QuickActionsCard from "@/components/dashboard/quick-actions-card";
import AiChatbot from "@/components/dashboard/ai-chatbot";
import PestDetector from "@/components/dashboard/pest-detector";
import { DashboardActionProvider } from "@/hooks/use-dashboard-actions";
import { Location, LocationProvider, useLocation } from "@/hooks/use-location";


function Dashboard() {
  const [chatbotOpen, setChatbotOpen] = React.useState(false);
  const [pestDetectorOpen, setPestDetectorOpen] = React.useState(false);
  const { location } = useLocation();

  return (
    <SidebarProvider>
      <DashboardActionProvider 
        openChatbot={() => setChatbotOpen(true)}
        openPestDetector={() => setPestDetectorOpen(true)}
      >
        <AppSidebar />
        <SidebarInset>
          <Header />
          <main className="p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-3">
                <h1 className="font-headline text-3xl font-bold text-foreground animate-fade-in-down">
                  Dashboard
                </h1>
              </div>
              
              <QuickActionsCard
                onChatbotOpen={() => setChatbotOpen(true)}
                onPestDetectorOpen={() => setPestDetectorOpen(true)}
              />
              <WeatherCard location={location} />
              <MarketPricesCard location={location} />
            </div>
          </main>
        </SidebarInset>
        <AiChatbot open={chatbotOpen} onOpenChange={setChatbotOpen} />
        <PestDetector open={pestDetectorOpen} onOpenChange={setPestDetectorOpen} />
      </DashboardActionProvider>
    </SidebarProvider>
  )
}

export default function DashboardPage() {
  return (
    <LocationProvider>
      <Dashboard />
    </LocationProvider>
  )
}
    