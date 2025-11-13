import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, RefreshCw, Share2, Check } from "lucide-react";
import { useState } from "react";
import type { Mood } from "./MoodSelector";

interface QuoteCardProps {
  quote: string;
  mood: Mood;
  onRegenerate: () => void;
  isGenerating?: boolean;
}

export default function QuoteCard({ quote, mood, onRegenerate, isGenerating }: QuoteCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(quote);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          text: quote,
          title: 'Motivational Quote',
        });
      } catch (err) {
        console.log('Share failed:', err);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <Card className="max-w-2xl mx-auto p-8 md:p-12 rounded-3xl">
      <div className="mb-6">
        <Badge variant="secondary" className="capitalize" data-testid={`badge-mood-${mood}`}>
          {mood}
        </Badge>
      </div>

      <blockquote className="text-xl md:text-2xl text-foreground italic leading-relaxed mb-8">
        "{quote}"
      </blockquote>

      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          size="default"
          onClick={handleCopy}
          data-testid="button-copy-quote"
        >
          {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
          {copied ? 'Copied!' : 'Copy'}
        </Button>

        <Button
          variant="outline"
          size="default"
          onClick={onRegenerate}
          disabled={isGenerating}
          data-testid="button-regenerate-quote"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
          Regenerate
        </Button>

        <Button
          variant="outline"
          size="default"
          onClick={handleShare}
          data-testid="button-share-quote"
        >
          <Share2 className="h-4 w-4 mr-2" />
          Share
        </Button>
      </div>
    </Card>
  );
}
