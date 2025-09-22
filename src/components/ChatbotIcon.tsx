import React from 'react';
import { MessageSquare } from 'lucide-react';

interface ChatbotIconProps {
  onClick: () => void;
}

export default function ChatbotIcon({ onClick }: ChatbotIconProps) {
  return (
    <button
  onClick={onClick}
  className="fixed bottom-2 right-2 z-50 bg-primary text-white rounded-full p-3 shadow-lg hover:bg-primary/90 transition-all"
  aria-label="Open AI Assistant"
>
  <MessageSquare className="w-6 h-6" />
</button>
  );
}