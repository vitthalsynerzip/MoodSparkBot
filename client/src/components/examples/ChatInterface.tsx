import ChatInterface from '../ChatInterface';

export default function ChatInterfaceExample() {
  const mockMessages = [
    {
      id: '1',
      type: 'user' as const,
      content: 'I need some motivation for my work today',
    },
    {
      id: '2',
      type: 'ai' as const,
      content: 'Success is not final, failure is not fatal: it is the courage to continue that counts. Keep pushing forward!',
      mood: 'motivated' as const,
    },
    {
      id: '3',
      type: 'user' as const,
      content: 'Something for when I feel stressed',
    },
    {
      id: '4',
      type: 'ai' as const,
      content: 'Take a deep breath. This moment is temporary. You have the strength to overcome any challenge.',
      mood: 'stressed' as const,
    },
  ];

  return (
    <div className="h-screen bg-background">
      <ChatInterface
        messages={mockMessages}
        onSendMessage={(msg) => console.log('Message sent:', msg)}
        isLoading={false}
      />
    </div>
  );
}
