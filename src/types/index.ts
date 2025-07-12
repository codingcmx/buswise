import type { ReactNode } from "react";

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: ReactNode;
  timestamp: Date;
};

export type FormState = 'idle' | 'loading' | 'success' | 'error';
