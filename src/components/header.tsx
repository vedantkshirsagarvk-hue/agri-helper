
"use client";

import React, { useEffect, useState } from "react";

/**
 * Simple Header component with a location modal.
 * Drop this file into src/components/header.tsx and import/use <Header /> in your app.
 *
 * Uses conditional rendering for the modal (no external Dialog lib) to avoid parser issues.
 */

export default function Header(): JSX.Element {
  const [isLocationModalOpen, setIsLocationModalOpen] = useState<boolean>(false);
  const [location, setLocation] = useState<string>("");

  // load saved location only on client
  useEffect(() => {
    try {
      const saved = localStorage.getItem("farm_location");
      if (saved) setLocation(saved);
    } catch {
      // ignore when localStorage isn't available (SSR)
    }
  }, []);

  /**
   * Original logic in your snippet:
   * if (location || !isOpen) { setIsLocationModalOpen(isOpen) }
   *
   * This helper follows that same rule: allow closing always, opening allowed too.
   */
  function handleOpenChange(isOpen: boolean) {
    if (location || !isOpen) {
      setIsLocationModalOpen(isOpen);
    } else {
      // If you want to block opening when no location exists,
      // keep this branch empty. For now we'll open so user can set location.
      setIsLocationModalOpen(isOpen);
    }
  }

  function saveLocationAndClose() {
    try {
      localStorage.setItem("farm_location", location);
    } catch {
      // ignore localStorage errors
    }
    setIsLocationModalOpen(false);
  }

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold">
            SA
          </div>
          <h1 className="text-lg font-semibold">Smart Agri Advisor</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-600">Location: {location || "Not set"}</div>
          <button
            onClick={() => handleOpenChange(true)}
            className="px-3 py-1 rounded-md bg-green-600 text-white hover:bg-green-700"
          >
            Set Location
          </button>
        </div>
      </div>

      {/* Simple modal (conditionally rendered). Accessible attributes included. */}
      {isLocationModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="location-modal-title"
        >
          {/* overlay */}
          <div
            onClick={() => handleOpenChange(false)}
            className="absolute inset-0 bg-black/40"
          />

          {/* modal content */}
          <div className="relative z-10 w-full max-w-md mx-4 bg-white rounded-lg shadow-lg p-6">
            <h2 id="location-modal-title" className="text-xl font-semibold mb-3">
              Set your location
            </h2>

            <label className="block text-sm text-gray-700 mb-1">Village / City / PIN code</label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Taluka, Village or PIN code"
              className="w-full border rounded-md px-3 py-2 mb-4"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => handleOpenChange(false)}
                className="px-3 py-1 rounded-md border"
              >
                Cancel
              </button>

              <button
                onClick={saveLocationAndClose}
                className="px-4 py-1 rounded-md bg-green-600 text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
