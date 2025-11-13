import MoodSelector from '../MoodSelector';
import { useState } from 'react';

export default function MoodSelectorExample() {
  const [selectedMood, setSelectedMood] = useState<string>();
  
  return (
    <div className="min-h-screen bg-background p-8">
      <MoodSelector 
        onMoodSelect={(mood) => {
          setSelectedMood(mood);
          console.log('Mood selected:', mood);
        }}
        selectedMood={selectedMood as any}
      />
    </div>
  );
}
