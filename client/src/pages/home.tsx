import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import HeroSection from "@/components/HeroSection";
import MoodSelector from "@/components/MoodSelector";
import QuoteCard from "@/components/QuoteCard";
import ChatInterface from "@/components/ChatInterface";
import QuoteHistory from "@/components/QuoteHistory";
import ThemeToggle from "@/components/ThemeToggle";
import { ArrowLeft, MessageSquare, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Mood } from "@/components/MoodSelector";
import type { GenerateQuoteResponse } from "@shared/schema";

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  mood?: Mood;
}

interface HistoryItem {
  id: string;
  quote: string;
  mood: Mood;
  timestamp: Date;
}

export default function HomePage() {
  const [view, setView] = useState<'hero' | 'mood' | 'quote'>('hero');
  const [selectedMood, setSelectedMood] = useState<Mood>();
  const [currentQuote, setCurrentQuote] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<'chat' | 'history'>('chat');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showChatMode, setShowChatMode] = useState(false);
  const { toast } = useToast();

  const generateQuote = async (mood: Mood, customPrompt?: string): Promise<string> => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/quotes/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mood, customPrompt }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate quote');
      }

      const data: GenerateQuoteResponse = await response.json();
      return data.quote;
    } catch (error) {
      console.error('Error generating quote:', error);
      toast({
        title: "Error",
        description: "Failed to generate quote. Please try again.",
        variant: "destructive",
      });
      return "You have the strength within you to overcome any challenge.";
    } finally {
      setIsGenerating(false);
    }
  };

  const handleMoodSelect = async (mood: Mood) => {
    setSelectedMood(mood);
    setView('quote');
    setShowChatMode(false);
    
    const quote = await generateQuote(mood);
    setCurrentQuote(quote);

    const newHistoryItem: HistoryItem = {
      id: Date.now().toString(),
      quote,
      mood,
      timestamp: new Date(),
    };
    setHistory([newHistoryItem, ...history]);
  };

  const handleRegenerate = async () => {
    if (selectedMood) {
      const quote = await generateQuote(selectedMood);
      setCurrentQuote(quote);

      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        quote,
        mood: selectedMood,
        timestamp: new Date(),
      };
      setHistory([newHistoryItem, ...history]);
    }
  };

  const handleSendMessage = async (content: string) => {
    setShowChatMode(true);
    
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
    };
    setMessages([...messages, userMessage]);

    const mood = selectedMood || 'motivated';
    const quote = await generateQuote(mood, content);
    
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: quote,
      mood,
    };
    setMessages([...messages, userMessage, aiMessage]);

    const newHistoryItem: HistoryItem = {
      id: Date.now().toString(),
      quote,
      mood,
      timestamp: new Date(),
    };
    setHistory([newHistoryItem, ...history]);
  };

  const handleBack = () => {
    if (view === 'quote') {
      setView('mood');
      setShowChatMode(false);
      setMessages([]);
    } else if (view === 'mood') {
      setView('hero');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {view !== 'hero' && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBack}
                data-testid="button-back"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}
            <h1 className="text-xl font-semibold text-foreground">MoodQuote</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main>
        {view === 'hero' && (
          <HeroSection onGetStarted={() => setView('mood')} />
        )}

        {view === 'mood' && (
          <div className="py-12 min-h-[calc(100vh-80px)] flex items-center">
            <MoodSelector
              onMoodSelect={handleMoodSelect}
              selectedMood={selectedMood}
            />
          </div>
        )}

        {view === 'quote' && (
          <div className="py-8">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'chat' | 'history')} className="max-w-4xl mx-auto">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8" data-testid="tabs-quote-view">
                <TabsTrigger value="chat" data-testid="tab-chat">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Chat
                </TabsTrigger>
                <TabsTrigger value="history" data-testid="tab-history">
                  <Clock className="h-4 w-4 mr-2" />
                  History
                </TabsTrigger>
              </TabsList>

              <TabsContent value="chat" className="mt-0">
                {!showChatMode ? (
                  <div className="space-y-8">
                    <div className="py-8">
                      {isGenerating && !currentQuote ? (
                        <div className="max-w-2xl mx-auto p-8 md:p-12 rounded-3xl bg-card border border-card-border flex flex-col items-center gap-6">
                          <div className="flex items-center gap-3">
                            <div className="flex gap-1">
                              <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                              <div className="w-3 h-3 rounded-full bg-primary animate-pulse delay-75" style={{ animationDelay: '0.15s' }} />
                              <div className="w-3 h-3 rounded-full bg-primary animate-pulse delay-150" style={{ animationDelay: '0.3s' }} />
                            </div>
                            <span className="text-base text-muted-foreground">Generating your personalized quote...</span>
                          </div>
                        </div>
                      ) : (
                        <QuoteCard
                          quote={currentQuote}
                          mood={selectedMood!}
                          onRegenerate={handleRegenerate}
                          isGenerating={isGenerating}
                        />
                      )}
                    </div>
                    <div className="max-w-2xl mx-auto px-4">
                      <div className="text-center mb-4">
                        <p className="text-muted-foreground text-sm">
                          Want a more specific quote? Ask below
                        </p>
                      </div>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const input = e.currentTarget.querySelector('input') as HTMLInputElement;
                        if (input.value.trim()) {
                          handleSendMessage(input.value.trim());
                          input.value = '';
                        }
                      }} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Ask for another quote or describe your feeling..."
                          className="flex-1 px-4 py-3 rounded-lg bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          data-testid="input-initial-chat"
                        />
                        <Button type="submit" size="icon" data-testid="button-send-initial">
                          <Send className="h-4 w-4" />
                        </Button>
                      </form>
                    </div>
                  </div>
                ) : (
                  <div className="h-[calc(100vh-240px)]">
                    <ChatInterface
                      messages={messages}
                      onSendMessage={handleSendMessage}
                      isLoading={isGenerating}
                    />
                  </div>
                )}
              </TabsContent>

              <TabsContent value="history" className="mt-0">
                <div className="py-4">
                  <QuoteHistory
                    items={history}
                    onQuoteClick={(item) => {
                      setCurrentQuote(item.quote);
                      setSelectedMood(item.mood);
                      setActiveTab('chat');
                    }}
                  />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </main>
    </div>
  );
}
