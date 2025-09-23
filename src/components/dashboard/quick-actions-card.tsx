
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, ScanEye } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

interface QuickActionsCardProps {
  onChatbotOpen: () => void;
  onPestDetectorOpen: () => void;
}

const ActionButton = ({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void}) => (
  <button
    onClick={onClick}
    className="group relative w-full h-full flex flex-col items-center justify-center rounded-lg bg-card-foreground/5 hover:bg-card-foreground/10 transition-all duration-300 p-4 aspect-square"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
    <div className="p-4 mb-2 rounded-full bg-primary/10 text-primary group-hover:bg-primary/20 group-hover:scale-110 transition-transform duration-300">
        {icon}
    </div>
    <span className="font-semibold text-sm text-center">{label}</span>
  </button>
)

export default function QuickActionsCard({ onChatbotOpen, onPestDetectorOpen }: QuickActionsCardProps) {
  const { t } = useTranslation();

  return (
    <Card className="h-full">
        <CardHeader>
          <CardTitle>{t("quickActions")}</CardTitle>
          <CardDescription>Your AI-powered tools</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <ActionButton
            icon={<Bot className="h-8 w-8" />}
            label={t("askAI")}
            onClick={onChatbotOpen}
          />
          <ActionButton
            icon={<ScanEye className="h-8 w-8" />}
            label={t("diagnoseCrop")}
            onClick={onPestDetectorOpen}
          />
        </CardContent>
      </Card>
  );
}
