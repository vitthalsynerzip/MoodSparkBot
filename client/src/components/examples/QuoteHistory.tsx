import QuoteHistory from '../QuoteHistory';

export default function QuoteHistoryExample() {
  const mockHistory = [
    {
      id: '1',
      quote: 'The only way to do great work is to love what you do. Stay focused and believe in yourself.',
      mood: 'motivated' as const,
      timestamp: new Date(Date.now() - 300000),
    },
    {
      id: '2',
      quote: 'Take a deep breath. This moment is temporary. You have the strength to overcome any challenge that comes your way.',
      mood: 'stressed' as const,
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: '3',
      quote: 'Every day is a new beginning. Take a deep breath, smile, and start again with renewed energy.',
      mood: 'happy' as const,
      timestamp: new Date(Date.now() - 7200000),
    },
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <QuoteHistory
        items={mockHistory}
        onQuoteClick={(item) => console.log('Clicked:', item)}
      />
    </div>
  );
}
