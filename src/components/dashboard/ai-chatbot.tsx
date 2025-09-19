"use client";

import { useState, useRef, useEffect, useCallback } from "react";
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
import { Bot, Loader2, Send, User, Mic, MicOff, Volume2, Waves } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { askAIchatbot } from "@/ai/flows/ai-chatbot-agriculture-queries";
import { textToSpeech } from "@/ai/flows/text-to-speech-flow";
import { cn } from "@/lib/utils";

interface AiChatbotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Message {
  id: number;
  role: "user" | "assistant";
  text: string;
  audioUrl?: string;
}

// Hook for speech recognition
const useSpeechRecognition = (onResult: (text: string) => void) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        onResult(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, [onResult]);
  
  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
    }
    setIsListening(!isListening);
  };

  return { isListening, toggleListening };
};


export default function AiChatbot({ open, onOpenChange }: AiChatbotProps) {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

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

  const handleSpeechResult = useCallback((text: string) => {
    setInput(text);
  }, []);

  const { isListening, toggleListening } = useSpeechRecognition(handleSpeechResult);


  const playAudio = (audioUrl: string) => {
    if (audioRef.current) {
      audioRef.current.src = audioUrl;
      audioRef.current.play().catch(e => console.error("Audio playback failed", e));
    }
  };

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
    setIsSynthesizing(false);

    try {
      const result = await askAIchatbot({ query: currentInput });
      
      setIsSynthesizing(true);
      const audioResult = await textToSpeech(result.answer);
      setIsSynthesizing(false);

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        text: result.answer,
        audioUrl: audioResult.media,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      
      if (audioResult.media) {
        playAudio(audioResult.media);
      }

    } catch (error) {
      const errorMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        text: t("errorOccurred"),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setIsSynthesizing(false);
    }
  };

  useEffect(() => {
    if(!isListening && input) {
        handleSubmit();
    }
  }, [isListening, input]);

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
                      "max-w-xs rounded-lg px-4 py-2 text-sm sm:max-w-sm flex items-center gap-2",
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    )}
                  >
                    <p style={{ whiteSpace: 'pre-wrap'}}>{message.text}</p>
                     {message.role === "assistant" && message.audioUrl && (
                      <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0" onClick={() => playAudio(message.audioUrl!)}>
                        <Volume2 className="h-4 w-4" />
                      </Button>
                    )}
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
              {(isLoading || isSynthesizing) && (
                <div className="flex items-start gap-3 justify-start">
                   <Avatar className="h-8 w-8 border bg-primary text-primary-foreground">
                      <AvatarFallback>
                        <Bot size={20}/>
                      </AvatarFallback>
                    </Avatar>
                  <div className="flex items-center space-x-2 rounded-lg bg-muted px-4 py-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>{isLoading ? t("analyzing") : "Synthesizing audio..."}</span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
        <div className="border-t p-4 flex flex-col gap-2">
          {isListening && (
              <div className="flex justify-center items-center gap-2 text-primary">
                  <Waves size={20} className="animate-pulse" />
                  <span className="text-sm font-medium">Listening...</span>
              </div>
          )}
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("askAnything")}
              disabled={isLoading || isListening}
            />
             <Button type="button" variant="outline" size="icon" onClick={toggleListening} disabled={isLoading}>
              {isListening ? <MicOff className="h-4 w-4 text-red-500" /> : <Mic className="h-4 w-4" />}
              <span className="sr-only">Toggle Microphone</span>
            </Button>
            <Button type="submit" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
              <span className="sr-only">{t("sendMessage")}</span>
            </Button>
          </form>
        </div>
         <audio ref={audioRef} className="hidden" />
      </SheetContent>
    </Sheet>
  );
}
