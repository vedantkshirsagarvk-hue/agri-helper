"use client";

import * as React from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Logo } from "./logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <div className="hidden md:block">
          <Logo />
        </div>
      </div>
      <div className="flex items-center gap-4">
        {/* Right side actions can be added here */}
      </div>
    </header>
  );
}
