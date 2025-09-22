
"use client";

import * as React from "react";
import Image from "next/image";
import {
  Cloud,
  DollarSign,
  Droplets,
  Leaf,
  Users,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

// This is a single-file component that includes its own styles.
// In a larger app, these styles would typically be in a separate CSS file.
const PageSpecificStyles = () => (
  <style jsx global>{`
    /* Fonts */
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Roboto:wght@400;500&display=swap');

    .font-orbitron { font-family: 'Orbitron', sans-serif; }
    .font-roboto { font-family: 'Roboto', sans-serif; }

    /* Custom App Styles */
    .app-bg { background-color: #f0f5f0; }
    .text-main { color: #333; }

    /* Navbar */
    .nav-bg { background-color: #4CAF50; }
    .nav-text { color: #fff; }

    /* Hero Section */
    .hero-bg {
      background: linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1582344442367-7986f96be1f7?auto=format&fit=crop&w=1470&q=80') no-repeat center/cover;
    }
    .hero-text { color: #fff; }
    .hero-button { background-color: #FFEB3B; color: #333; transition: 0.3s; }
    .hero-button:hover { background-color: #FFC107; transform: scale(1.05); }

    /* Dashboard Cards */
    .dashboard-card {
      background-color: #fff;
      box-shadow: 0 6px 15px rgba(0,0,0,0.1);
      transition: transform 0.3s;
    }
    .dashboard-card:hover { transform: translateY(-5px); }
    .card-title-color { color: #4CAF50; }

    /* Footer */
    .footer-bg { background-color: #8D6E63; }
    .footer-text { color: #fff; }
    .footer-link { color: #FFEB3B; }
    .footer-link:hover { text-decoration: underline; }
  `}</style>
);

const Card = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
    <div className="dashboard-card p-6 rounded-lg">
        <h3 className="font-orbitron font-bold text-xl mb-4 card-title-color flex items-center gap-2">
            {icon}
            {title}
        </h3>
        <div className="font-roboto text-main">{children}</div>
    </div>
);

export default function AgriSmartPage() {
    const dashboardRef = React.useRef<HTMLDivElement>(null);

    const scrollToDashboard = () => {
        dashboardRef.current?.scrollIntoView({ behavior: 'smooth' });
    };
    
    // Sample Data
    const crops = [
      {name:'Wheat', status:'Healthy'},
      {name:'Rice', status:'Needs Water'},
      {name:'Corn', status:'Good'},
    ];

    const weather = {
        temp: '28',
        humidity: '75',
        condition: 'Partly Cloudy'
    };

    const marketPrices = [
      {crop:'Wheat', price:'₹2200/qtl'},
      {crop:'Rice', price:'₹1800/qtl'},
      {crop:'Corn', price:'₹2000/qtl'}
    ];

    const laborData = [
      {date:'22 Sep', available:5},
      {date:'23 Sep', available:10},
    ];

  return (
    <>
      <PageSpecificStyles />
      <div className="font-roboto app-bg text-main min-h-screen">
        
        {/* Navbar */}
        <nav className="nav-bg flex justify-between items-center px-8 py-4 shadow-md">
            <h1 className="font-orbitron text-2xl font-bold nav-text">AgriSmart</h1>
            <ul className="hidden md:flex list-none gap-6 nav-text font-medium">
                <li className="cursor-pointer hover:underline">Home</li>
                <li className="cursor-pointer hover:underline">Dashboard</li>
                <li className="cursor-pointer hover:underline">Profile</li>
            </ul>
        </nav>

        {/* Hero Section */}
        <section className="hero-bg flex flex-col items-center justify-center text-center p-8 min-h-[70vh]">
            <h2 className="font-orbitron text-5xl font-bold hero-text mb-5 shadow-lg">Grow Smarter, Farm Better</h2>
            <p className="text-xl hero-text mb-8 max-w-2xl">
                Real-time updates on crops, weather, market prices, and labor availability.
            </p>
            <button onClick={scrollToDashboard} className="hero-button font-bold py-3 px-6 rounded-lg text-lg">
                View Dashboard
            </button>
        </section>

        {/* Dashboard Section */}
        <section className="py-16 px-8" id="dashboard" ref={dashboardRef}>
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <Card icon={<Leaf />} title="Crop Info">
                    {crops.map(c => <p key={c.name} className="mb-1">{c.name}: <span className="font-medium">{c.status}</span></p>)}
                </Card>
                <Card icon={<Cloud />} title="Weather Updates">
                    <p>Temp: {weather.temp}°C</p>
                    <p>Humidity: {weather.humidity}%</p>
                    <p>Condition: {weather.condition}</p>
                </Card>
                <Card icon={<DollarSign />} title="Market Prices">
                    {marketPrices.map(m => <p key={m.crop} className="mb-1">{m.crop}: <span className="font-medium">{m.price}</span></p>)}
                </Card>
                <Card icon={<Users />} title="Labor Availability">
                     {laborData.map(l => <p key={l.date} className="mb-1">{l.date}: <span className="font-medium">{l.available} workers</span></p>)}
                </Card>
            </div>
        </section>
        
        {/* Footer */}
        <footer className="footer-bg footer-text text-center p-5">
            <p className="mb-2">&copy; 2025 AgriSmart. All Rights Reserved.</p>
            <div className="flex justify-center gap-4">
                <a href="#" className="footer-link"><Facebook size={20} /></a>
                <a href="#" className="footer-link"><Instagram size={20} /></a>
                <a href="#" className="footer-link"><Twitter size={20} /></a>
            </div>
        </footer>
      </div>
    </>
  );
}

    