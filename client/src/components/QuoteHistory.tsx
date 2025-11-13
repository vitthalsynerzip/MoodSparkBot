import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import type { Mood } from "./MoodSelector";

interface HistoryItem {
  id: string;
  quote: string;
  mood: Mood;
  timestamp: Date;
}

interface QuoteHistoryProps {
  items: HistoryItem[];
  onQuoteClick?: (item: HistoryItem) => void;
}

export default function QuoteHistory({ items, onQuoteClick }: QuoteHistoryProps) {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
          <Clock className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">No history yet</h3>
        <p className="text-sm text-muted-foreground">
          Your generated quotes will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4">
      <h2 className="text-2xl font-semibold text-foreground mb-6">Recent Quotes</h2>
      
      <div className="space-y-4">
        {items.map((item) => (
          <Card
            key={item.id}
            className={`p-4 md:p-6 rounded-xl transition-all ${
              onQuoteClick ? 'cursor-pointer hover-elevate active-elevate-2' : ''
            }`}
            onClick={() => onQuoteClick?.(item)}
            data-testid={`card-history-${item.id}`}
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <Badge variant="secondary" className="capitalize">
                {item.mood}
              </Badge>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{formatTime(item.timestamp)}</span>
              </div>
            </div>
            
            <p className="text-sm md:text-base text-foreground line-clamp-2 leading-relaxed">
              "{item.quote}"
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
