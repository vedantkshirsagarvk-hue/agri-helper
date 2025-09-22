
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, ScanEye } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { useRef, MouseEvent } from "react";

interface QuickActionsCardProps {
  onChatbotOpen: () => void;
  onPestDetectorOpen: () => void;
}

export default function QuickActionsCard({ onChatbotOpen, onPestDetectorOpen }: QuickActionsCardProps) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);

    const rotateY = x * 10;
    const rotateX = -y * 10;

    containerRef.current.style.setProperty('--rotate-x', `${rotateX}deg`);
    containerRef.current.style.setProperty('--rotate-y', `${rotateY}deg`);
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty('--rotate-x', '0deg');
    containerRef.current.style.setProperty('--rotate-y', '0deg');
  };

  return (
    <div
      className="perspective-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={containerRef}
    >
      <Card className="h-full perspective-card">
        <CardHeader>
          <CardTitle className="font-headline">{t("quickActions")}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Button
            variant="outline"
            className="h-auto w-full flex-col gap-2 rounded-lg border-2 p-6 transition-all hover:border-primary hover:bg-primary/5 hover:scale-105"
            onClick={onChatbotOpen}
          >
            <Bot className="h-10 w-10 text-primary" />
            <span className="font-semibold">{t("askAI")}</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full flex-col gap-2 rounded-lg border-2 p-6 transition-all hover:border-primary hover:bg-primary/5 hover:scale-105"
            onClick={onPestDetectorOpen}
          >
            <ScanEye className="h-10 w-10 text-primary" />
            <span className="font-semibold">{t("diagnoseCrop")}</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
