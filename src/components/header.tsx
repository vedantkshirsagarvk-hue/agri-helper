
"use client";

import React, { useEffect, useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTranslation } from '@/hooks/use-translation';
import { Languages, MapPin } from 'lucide-react';
import { LanguageSelector } from './language-selector';
import { LocationSelector } from './location-selector';


export default function Header(): JSX.Element {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b px-4 md:px-6">
       <div />
       <div className="flex items-center gap-4">
        <LocationSelector />
        <LanguageSelector />
      </div>
    </header>
  );
}
