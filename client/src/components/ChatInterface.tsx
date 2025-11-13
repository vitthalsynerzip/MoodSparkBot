import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Send, Sparkles } from "lucide-react";
import { useState } from "react";
import type { Mood } from "./MoodSelector";

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  mood?: Mood;
}

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export default function ChatInterface({ messages, onSendMessage, isLoading }: ChatInterfaceProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput("");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 h-full flex flex-col">
      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.type === 'user' ? (
              <div className="max-w-xs md:max-w-sm">
                <Card className="px-4 py-3 rounded-2xl bg-primary text-primary-foreground">
                  <p className="text-sm md:text-base">{message.content}</p>
                </Card>
              </div>
            ) : (
              <div className="w-full">
                <Card className="p-6 md:p-8 rounded-2xl">
                  {message.mood && (
                    <Badge variant="secondary" className="mb-3 capitalize" data-testid={`badge-message-mood-${message.mood}`}>
                      {message.mood}
                    </Badge>
                  )}
                  <blockquote className="text-base md:text-lg italic text-foreground leading-relaxed">
                    "{message.content}"
                  </blockquote>
                  <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                    <Sparkles className="h-3 w-3" />
                    <span>AI Generated</span>
                  </div>
                </Card>
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <Card className="p-6 rounded-2xl">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-75" />
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-150" />
                </div>
                <span className="text-sm text-muted-foreground">Generating your quote...</span>
              </div>
            </Card>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="sticky bottom-0 bg-background pt-4 pb-4 border-t">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask for another quote or describe your feeling..."
            className="flex-1"
            disabled={isLoading}
            data-testid="input-chat-message"
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={!input.trim() || isLoading}
            data-testid="button-send-message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
