import QuoteCard from '../QuoteCard';

export default function QuoteCardExample() {
  return (
    <div className="min-h-screen bg-background p-8 flex items-center">
      <QuoteCard
        quote="The only way to do great work is to love what you do. Stay focused and believe in yourself."
        mood="motivated"
        onRegenerate={() => console.log('Regenerate clicked')}
        isGenerating={false}
      />
    </div>
  );
}
