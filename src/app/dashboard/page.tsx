
"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import AppSidebar from "@/components/app-sidebar";
import Header from "@/components/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import WeatherCard from "@/components/dashboard/weather-card";
import MarketPricesCard from "@/components/dashboard/market-prices-card";
import QuickActionsCard from "@/components/dashboard/quick-actions-card";
import { DashboardActionProvider } from "@/hooks/use-dashboard-actions";
import { LocationProvider, useLocation } from "@/hooks/use-location";
import { Skeleton } from "@/components/ui/skeleton";

const AiChatbot = dynamic(() => import("@/components/dashboard/ai-chatbot"), {
  ssr: false,
  loading: () => <div className="hidden" />,
});

const PestDetector = dynamic(() => import("@/components/dashboard/pest-detector"), {
  ssr: false,
  loading: () => <div className="hidden" />,
});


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

function DashboardLoading() {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <Header />
                <main className="p-4 sm:p-6 lg:p-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <div className="lg:col-span-3">
                             <Skeleton className="h-10 w-48" />
                        </div>
                        <Skeleton className="h-48 rounded-lg" />
                        <Skeleton className="h-48 rounded-lg" />
                        <Skeleton className="h-96 rounded-lg lg:col-span-2" />
                    </div>
                </main>
            </SidebarInset>
        </SidebarProvider>
    )
}

export default function DashboardPage() {
  return (
    <React.Suspense fallback={<DashboardLoading />}>
      <LocationProvider>
        <Dashboard />
      </LocationProvider>
    </React.Suspense>
  )
}
