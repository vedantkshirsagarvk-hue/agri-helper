
"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Header from "@/components/header";
import MarketPricesCard from "@/components/dashboard/market-prices-card";
import QuickActionsCard from "@/components/dashboard/quick-actions-card";
import WeatherCard from "@/components/dashboard/weather-card";
import { DashboardActionProvider } from "@/hooks/use-dashboard-actions";
import { LocationProvider, useLocation } from "@/hooks/use-location";
import { Skeleton } from "@/components/ui/skeleton";
import Sidebar from "@/components/sidebar";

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
      <DashboardActionProvider 
        openChatbot={() => setChatbotOpen(true)}
        openPestDetector={() => setPestDetectorOpen(true)}
      >
        <div className="flex min-h-screen w-full">
          <Sidebar />
          <div className="flex flex-col flex-1">
            <Header />
            <main className="p-4 sm:p-6 lg:p-8 flex-1">
              <div className="mb-6">
                   <h1 className="text-3xl font-bold">
                    Dashboard
                  </h1>
              </div>
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                      <WeatherCard location={location} />
                  </div>
                  <div className="lg:col-span-1">
                      <QuickActionsCard
                          onChatbotOpen={() => setChatbotOpen(true)}
                          onPestDetectorOpen={() => setPestDetectorOpen(true)}
                      />
                  </div>
                  <div className="w-full lg:col-span-3">
                      <MarketPricesCard location={location} />
                  </div>
              </div>
            </main>
          </div>
        </div>
        <AiChatbot open={chatbotOpen} onOpenChange={setChatbotOpen} />
        <PestDetector open={pestDetectorOpen} onOpenChange={setPestDetectorOpen} />
      </DashboardActionProvider>
  )
}

function DashboardLoading() {
    return (
        <div className="flex min-h-screen w-full">
            <Sidebar />
            <div className="flex flex-col flex-1">
                <Header />
                <main className="p-4 sm:p-6 lg:p-8 flex-1">
                    <div className="mb-6">
                        <Skeleton className="h-10 w-48" />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <Skeleton className="h-64 rounded-lg" />
                        </div>
                        <div className="lg:col-span-1">
                            <Skeleton className="h-64 rounded-lg" />
                        </div>
                        <div className="lg:col-span-3">
                            <Skeleton className="h-96 rounded-lg" />
                        </div>
                    </div>
                </main>
            </div>
        </div>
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

