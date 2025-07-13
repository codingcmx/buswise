"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import type { ChatMessage } from "@/types";
import { nanoid } from "nanoid";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SendHorizonal, Bot, User, CircleHelp, Search, Ticket } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ChatMessageBubble } from "./chat-message";
import { ChatActions } from "./chat-actions";
import { BusSearchForm } from "./bus-search-form";
import { BookingRetrievalForm } from "./booking-retrieval-form";
import { getAiAnswer, getRecommendedRoutes, getBookingDetails } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { RecommendRoutesAndBusesInput, RecommendRoutesAndBusesOutput } from "@/ai/flows/recommend-routes-and-buses";
import type { RetrieveBookingDetailsInput } from "@/ai/flows/retrieve-booking-details";
import { BookingDetailsDisplay } from "./booking-details-display";
import { BusRecommendationDisplay } from "./bus-recommendation-display";

export function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const [activeForm, setActiveForm] = useState<'search' | 'booking' | null>(null);

  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Welcome message and actions on initial load
    if (messages.length === 0) {
      setMessages([
        {
          id: nanoid(),
          role: "assistant",
          content: <ChatActions onSelectAction={handleActionSelect} />,
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleActionSelect = (action: 'search' | 'booking' | 'faq') => {
    let systemMessage = "";
    if (action === 'search') {
      setActiveForm('search');
      systemMessage = "Great! Please provide your travel details below.";
    } else if (action === 'booking') {
      setActiveForm('booking');
      systemMessage = "Sure, I can help with that. Please enter your booking reference and phone number.";
    } else {
       setActiveForm(null);
       systemMessage = "Of course. What would you like to know?";
    }

    setMessages(prev => [
      ...prev,
      { id: nanoid(), role: "system", content: systemMessage, timestamp: new Date() },
    ]);
  };
  
  const handleFormSubmit = async (type: 'search' | 'booking', data: any) => {
    setActiveForm(null);
    let userMessageContent = "";
    if (type === 'search') {
      const { origin, destination, travelDate } = data as RecommendRoutesAndBusesInput;
      const formattedDate = new Date(travelDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      userMessageContent = `Find buses from ${origin} to ${destination} on ${formattedDate}`;
    } else {
      userMessageContent = `Find my booking with reference: ${(data as RetrieveBookingDetailsInput).bookingReference}`;
    }
    
    const userMessage: ChatMessage = { id: nanoid(), role: "user", content: userMessageContent, timestamp: new Date() };
    const loadingMessage: ChatMessage = { id: nanoid(), role: "assistant", content: "Thinking...", timestamp: new Date() };
    
    setMessages(prev => [...prev, userMessage, loadingMessage]);

    startTransition(async () => {
      const result = type === 'search' 
        ? await getRecommendedRoutes(data as RecommendRoutesAndBusesInput) 
        : await getBookingDetails(data as RetrieveBookingDetailsInput);

      if (result.success) {
        let content: React.ReactNode;
        if (type === 'search') {
            content = <BusRecommendationDisplay recommendations={result.data as RecommendRoutesAndBusesOutput} />;
        } else { // booking
            content = <BookingDetailsDisplay details={result.data as string} />;
        }
        setMessages(prev => prev.map(msg => msg.id === loadingMessage.id ? { ...msg, content } : msg));
      } else {
        setMessages(prev => prev.map(msg => msg.id === loadingMessage.id ? { ...msg, content: result.error || 'An unexpected error occurred.' } : msg));
        toast({
            variant: "destructive",
            title: "Error",
            description: result.error || 'An unexpected error occurred.',
        });
      }
    });
  };

  const handleSendMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: ChatMessage = { id: nanoid(), role: "user", content: input, timestamp: new Date() };
    const loadingMessage: ChatMessage = { id: nanoid(), role: "assistant", content: "Thinking...", timestamp: new Date() };
    
    setMessages(prev => [...prev, userMessage, loadingMessage]);
    setInput("");

    startTransition(async () => {
      const result = await getAiAnswer({ question: input });

      if (result.success) {
        setMessages(prev => prev.map(msg => msg.id === loadingMessage.id ? { ...msg, content: result.data } : msg));
      } else {
        setMessages(prev => prev.map(msg => msg.id === loadingMessage.id ? { ...msg, content: result.error || 'An unexpected error occurred.' } : msg));
        toast({
            variant: "destructive",
            title: "Error",
            description: result.error || 'An unexpected error occurred.',
        });
      }
    });
  };

  return (
    <div className="flex flex-col h-full bg-sidebar">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <AnimatePresence>
          <div className="space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <ChatMessageBubble {...message} />
              </motion.div>
            ))}
            {isPending && messages[messages.length-1].role !== 'assistant' && (
                <motion.div
                    key="thinking"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                >
                    <ChatMessageBubble id="thinking-bubble" role="assistant" content="Thinking..." timestamp={new Date()} />
                </motion.div>
            )}
          </div>
        </AnimatePresence>
      </ScrollArea>
      <div className="p-4 border-t bg-sidebar-background border-sidebar-border">
         {activeForm === 'search' && <BusSearchForm onSubmit={data => handleFormSubmit('search', data)} onCancel={() => setActiveForm(null)} />}
         {activeForm === 'booking' && <BookingRetrievalForm onSubmit={data => handleFormSubmit('booking', data)} onCancel={() => setActiveForm(null)} />}
         {activeForm === null && (
            <form onSubmit={handleSendMessage} className="flex items-start gap-2">
                <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a question or describe your trip..."
                    className="flex-1 resize-none bg-background focus-visible:ring-primary"
                    rows={1}
                    onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e as any);
                    }
                    }}
                />
                <Button type="submit" size="icon" disabled={isPending || !input.trim()} className="shrink-0">
                    <SendHorizonal />
                </Button>
            </form>
         )}
      </div>
    </div>
  );
}
