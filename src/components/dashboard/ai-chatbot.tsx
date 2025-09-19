"use client";

import { useState, useRef, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, Loader2, Send, User } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { askAIchatbot } from "@/ai/flows/ai-chatbot-agriculture-queries";
import { cn } from "@/lib/utils";

interface AiChatbotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Message {
  id: number;
  role: "user" | "assistant";
  text: string;
}

export default function AiChatbot({ open, onOpenChange }: AiChatbotProps) {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          id: 0,
          role: "assistant",
          text: t("chatbotWelcome"),
        },
      ]);
    }
  }, [open, messages.length, t]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      text: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
      const result = await askAIchatbot({ query: currentInput });
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        text: result.answer,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        text: t("errorOccurred"),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-headline flex items-center gap-2">
            <Bot className="text-primary" /> {t("chatbot")}
          </SheetTitle>
          <SheetDescription>{t("askAnything")}</SheetDescription>
        </SheetHeader>
        <div className="flex-grow overflow-hidden">
          <ScrollArea className="h-full" ref={scrollAreaRef}>
            <div className="space-y-4 p-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex items-start gap-3",
                    message.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {message.role === "assistant" && (
                    <Avatar className="h-8 w-8 border bg-primary text-primary-foreground">
                      <AvatarFallback>
                        <Bot size={20}/>
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      "max-w-xs rounded-lg px-4 py-2 text-sm sm:max-w-sm",
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    )}
                  >
                     <p style={{ whiteSpace: 'pre-wrap'}}>{message.text}</p>
                  </div>
                  {message.role === "user" && (
                     <Avatar className="h-8 w-8 border bg-secondary text-secondary-foreground">
                      <AvatarFallback>
                        <User size={20}/>
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-3 justify-start">
                   <Avatar className="h-8 w-8 border bg-primary text-primary-foreground">
                      <AvatarFallback>
                        <Bot size={20}/>
                      </AvatarFallback>
                    </Avatar>
                  <div className="flex items-center space-x-2 rounded-lg bg-muted px-4 py-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>{t("analyzing")}</span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
        <div className="border-t p-4">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("askAnything")}
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
              <span className="sr-only">{t("sendMessage")}</span>
            </Button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
