
"use client";

import React, { useState, useEffect } from 'react';

// Define the shape of the weather data we expect from the API
interface WeatherData {
  main: {
    temp: number;
  };
  weather: {
    description: string;
  }[];
}

/**
 * A self-contained Header component for React + TypeScript.
 * - Shows app branding (logo + title).
 * - Manages user location via a modal and localStorage.
 * - Fetches and displays live weather from OpenWeatherMap API based on the saved location.
 * - Styled with Tailwind CSS and uses conditional rendering for the modal to avoid external UI libraries.
 */
export default function Header(): JSX.Element {
  // Reads the API key from environment variables.
  const OPENWEATHERMAP_API_KEY = process.env.NEXT_PUBLIC_OPENWEATHERMAP_API_KEY;

  const [location, setLocation] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalInput, setModalInput] = useState<string>("");

  // Effect to load location from localStorage and fetch weather on initial render
  useEffect(() => {
    try {
      const savedLocation = localStorage.getItem("user_location");
      if (savedLocation) {
        setLocation(savedLocation);
        setModalInput(savedLocation); // Sync modal input with loaded location
      }
    } catch (e) {
      console.error("Could not access localStorage:", e);
    }
  }, []);

  // Effect to fetch weather whenever the location changes
  useEffect(() => {
    if (location && OPENWEATHERMAP_API_KEY && OPENWEATHERMAP_API_KEY !== "YOUR_OPENWEATHERMAP_API_KEY") {
      const fetchWeather = async () => {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${OPENWEATHERMAP_API_KEY}`;
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error('Weather data not found');
          }
          const data: WeatherData = await response.json();
          setWeather(data);
        } catch (error) {
          console.error("Failed to fetch weather:", error);
          setWeather(null); // Clear weather on error
        }
      };
      fetchWeather();
    } else {
        setWeather(null); // Clear weather if location is not set
    }
  }, [location, OPENWEATHERMAP_API_KEY]);

  const handleSave = () => {
    setLocation(modalInput);
    try {
      localStorage.setItem("user_location", modalInput);
    } catch (e) {
      console.error("Could not save to localStorage:", e);
    }
    setIsModalOpen(false);
  };

  return (
    <>
      <header className="flex items-center justify-between bg-green-700 text-white p-4 shadow-lg">
        {/* Left side: Branding */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-green-700 font-bold text-lg">
            SA
          </div>
          <h1 className="text-xl font-semibold hidden sm:block">Smart Agri Advisor</h1>
        </div>

        {/* Right side: Location, Weather, and Button */}
        <div className="flex items-center gap-4">
          <div className="text-center sm:text-right">
            <div className="font-semibold">{location || "Not set"}</div>
            {weather ? (
              <div className="text-sm opacity-90">
                🌡 {weather.main.temp.toFixed(1)}°C | {weather.weather[0].description}
              </div>
            ) : (
                 location && OPENWEATHERMAP_API_KEY && OPENWEATHERMAP_API_KEY !== 'YOUR_OPENWEATHERMAP_API_KEY' ? 
                 <div className="text-sm opacity-70">Loading weather...</div> : null
            )}
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-md bg-white text-green-700 font-semibold hover:bg-gray-200 transition-colors"
          >
            Set Location
          </button>
        </div>
      </header>

      {/* Location Modal using conditional rendering */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm mx-4">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Set Your Location</h2>
            <p className="text-sm text-gray-600 mb-4">
              Enter your city, village, or PIN code to get relevant weather information.
            </p>
            
            <input
              type="text"
              value={modalInput}
              onChange={(e) => setModalInput(e.target.value)}
              placeholder="e.g., Pune or 411001"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-600"
            />

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-md bg-green-700 text-white hover:bg-green-800"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
