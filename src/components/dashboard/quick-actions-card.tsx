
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

  return (
    <div>
      <Card className="h-full">
        <CardHeader>
          <CardTitle>{t("quickActions")}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Button
            variant="outline"
            className="h-auto w-full flex-col gap-2 rounded-lg border-2 p-6"
            onClick={onChatbotOpen}
          >
            <Bot className="h-10 w-10 text-primary" />
            <span className="font-semibold">{t("askAI")}</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto w-full flex-col gap-2 rounded-lg border-2 p-6"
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
