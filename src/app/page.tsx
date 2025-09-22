
"use client";

import * as React from "react";
import Image from "next/image";
import {
  Cloud,
  DollarSign,
  Leaf,
  Facebook,
  Instagram,
  Twitter,
  ScanEye,
  Bot,
} from "lucide-react";
import Link from "next/link";
import { LanguageSelector } from "@/components/language-selector";
import { useTranslation } from "@/hooks/use-translation";

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
    <div className="flex flex-col items-center p-6 text-center bg-card rounded-lg shadow-md transition-transform hover:-translate-y-1">
        <div className="p-3 mb-4 rounded-full bg-primary/10 text-primary">
            {icon}
        </div>
        <h3 className="mb-2 text-xl font-bold font-headline">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
    </div>
);

export default function LandingPage() {
    const { t } = useTranslation();
    return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-6">
            <Link href="/" className="flex items-center gap-2">
                <Leaf className="h-7 w-7 text-primary" />
                <span className="text-xl font-bold font-headline text-primary">
                    {t('appName')}
                </span>
            </Link>
          <nav className="hidden gap-6 md:flex items-center">
            <Link href="#features" className="text-sm font-medium transition-colors hover:text-primary">Features</Link>
            <Link href="#about" className="text-sm font-medium transition-colors hover:text-primary">About</Link>
            <Link href="#contact" className="text-sm font-medium transition-colors hover:text-primary">Contact</Link>
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSelector />
            <Link href="/login">
                <button className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-6 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                  Login
                </button>
            </Link>
            <Link href="/dashboard">
                <button className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                  Go to App
                </button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 lg:py-40">
           <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
            >
            <div className="blur-[106px] h-56 bg-gradient-to-br from-primary to-purple-400 dark:from-blue-700"></div>
            <div className="blur-[106px] h-32 bg-gradient-to-r from-cyan-400 to-sky-300 dark:to-indigo-600"></div>
            </div>
          <div className="container mx-auto px-4 text-center md:px-6">
            <h1 className="mb-4 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Smart Farming for a Better Harvest
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl">
              Get real-time AI-powered insights for crop management, pest detection, market prices, and weather forecasts. Everything a modern farmer needs.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <a href="/login" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
                Get Started
              </a>
              <Link href="#about">
                 <button className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">All-in-One Farming Toolkit</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                From planting to harvest, our tools provide the support you need.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              <FeatureCard 
                icon={<ScanEye className="w-8 h-8" />} 
                title="Pest & Disease Diagnosis"
                description="Upload a photo of your crop to instantly identify issues and get remedy recommendations."
              />
              <FeatureCard 
                icon={<Cloud className="w-8 h-8" />} 
                title="Hyperlocal Weather"
                description="Get accurate, real-time weather forecasts for your specific location to plan your activities."
              />
              <FeatureCard 
                icon={<DollarSign className="w-8 h-8" />} 
                title="Market Price Tracking"
                description="Track current market prices for your crops in nearby mandis to maximize your profit."
              />
              <FeatureCard 
                icon={<Bot className="w-8 h-8" />} 
                title="AI Farming Assistant"
                description="Ask our AI assistant anything about farming, from crop cycles to fertilizer use."
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Empowering Farmers with Technology</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Crop Adviser was built with a simple mission: to bring the power of modern technology to the fingertips of every farmer. We believe that by providing access to real-time data and intelligent tools, we can help you make more informed decisions, increase your yield, and build a more sustainable future for agriculture.
                        </p>
                         <p className="mt-4 text-muted-foreground">
                            Our platform integrates advanced AI, hyperlocal weather data, and real-time market information into a simple, easy-to-use interface that works for you.
                        </p>
                    </div>
                    <div className="relative h-80 w-full rounded-lg">
                         <Image 
                            src="https://images.unsplash.com/photo-1744230673231-865d54a0aba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxFbXBvd2VyaW5nJTIwRmFybWVycyUyMHdpdGglMjBUZWNobm9sb2d5fGVufDB8fHx8MTc1ODU3MDYxMXww&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Farmer using technology in a field"
                            fill
                            className="rounded-lg object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-8 md:px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="font-bold">Crop Adviser</span>
            </div>
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Crop Adviser. All Rights Reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground transition-colors hover:text-primary"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground transition-colors hover:text-primary"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground transition-colors hover:text-primary"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
