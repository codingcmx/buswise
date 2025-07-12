"use client";

import type { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";
import { Bot, User, CircleHelp } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ChatMessageBubble({ role, content, id }: ChatMessage) {
  const isUser = role === 'user';
  const isAssistant = role === 'assistant';
  const isSystem = role === 'system';

  if (isSystem) {
    return (
      <div className="text-center text-xs text-muted-foreground italic px-4 py-2">
        {content}
      </div>
    );
  }

  return (
    <div
      className={cn("flex items-start gap-3", {
        "justify-end": isUser,
      })}
    >
      {!isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Bot size={20} />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-[80%] rounded-lg p-3 text-sm shadow-sm",
          {
            "bg-primary text-primary-foreground rounded-br-none": isUser,
            "bg-card text-card-foreground rounded-bl-none": isAssistant,
          }
        )}
      >
        {typeof content === 'string' && content === 'Thinking...' ? (
            <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="h-2 w-2 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="h-2 w-2 bg-current rounded-full animate-bounce"></div>
            </div>
        ) : (
            typeof content === "string" ? <p className="whitespace-pre-wrap">{content}</p> : content
        )}
      </div>
      {isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback>
            <User size={20} />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
