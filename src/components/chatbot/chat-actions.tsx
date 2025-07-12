"use client";

import { Button } from "@/components/ui/button";
import { Search, Ticket, CircleHelp } from "lucide-react";

type ChatActionsProps = {
  onSelectAction: (action: 'search' | 'booking' | 'faq') => void;
};

export function ChatActions({ onSelectAction }: ChatActionsProps) {
  return (
    <div className="space-y-3">
      <p className="font-medium">Hello! How can I help you today?</p>
      <div className="flex flex-col space-y-2">
        <Button variant="outline" className="justify-start" onClick={() => onSelectAction('search')}>
          <Search className="mr-2 h-4 w-4" />
          Search for buses
        </Button>
        <Button variant="outline" className="justify-start" onClick={() => onSelectAction('booking')}>
          <Ticket className="mr-2 h-4 w-4" />
          Find my booking
        </Button>
        <Button variant="outline" className="justify-start" onClick={() => onSelectAction('faq')}>
          <CircleHelp className="mr-2 h-4 w-4" />
          Ask a question
        </Button>
      </div>
    </div>
  );
}
