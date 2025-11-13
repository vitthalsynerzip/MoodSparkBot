import { Card } from "@/components/ui/card";
import { Smile, Frown, Heart, Battery, Zap, Cloud } from "lucide-react";
import { useState } from "react";

export type Mood = "happy" | "sad" | "anxious" | "tired" | "motivated" | "stressed";

interface MoodOption {
  id: Mood;
  label: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
}

const moods: MoodOption[] = [
  { 
    id: "happy", 
    label: "Happy", 
    icon: Smile, 
    color: "text-emerald-400",
    gradient: "from-emerald-400 to-green-500"
  },
  { 
    id: "sad", 
    label: "Sad", 
    icon: Frown, 
    color: "text-blue-400",
    gradient: "from-blue-400 to-cyan-500"
  },
  { 
    id: "anxious", 
    label: "Anxious", 
    icon: Heart, 
    color: "text-orange-400",
    gradient: "from-orange-400 to-amber-500"
  },
  { 
    id: "tired", 
    label: "Tired", 
    icon: Battery, 
    color: "text-slate-400",
    gradient: "from-slate-400 to-gray-500"
  },
  { 
    id: "motivated", 
    label: "Motivated", 
    icon: Zap, 
    color: "text-yellow-400",
    gradient: "from-yellow-400 to-amber-500"
  },
  { 
    id: "stressed", 
    label: "Stressed", 
    icon: Cloud, 
    color: "text-rose-400",
    gradient: "from-rose-400 to-red-500"
  },
];

interface MoodSelectorProps {
  onMoodSelect: (mood: Mood) => void;
  selectedMood?: Mood;
}

export default function MoodSelector({ onMoodSelect, selectedMood }: MoodSelectorProps) {
  const [hoveredMood, setHoveredMood] = useState<Mood | null>(null);

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
          How are you feeling?
        </h2>
        <p className="text-base md:text-lg text-muted-foreground">
          Choose your current mood to get a personalized quote
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {moods.map((mood) => {
          const Icon = mood.icon;
          const isSelected = selectedMood === mood.id;
          const isHovered = hoveredMood === mood.id;
          
          return (
            <Card
              key={mood.id}
              className={`p-6 md:p-8 cursor-pointer transition-all duration-300 hover-elevate active-elevate-2 relative overflow-hidden ${
                isSelected ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => onMoodSelect(mood.id)}
              onMouseEnter={() => setHoveredMood(mood.id)}
              onMouseLeave={() => setHoveredMood(null)}
              data-testid={`card-mood-${mood.id}`}
            >
              {(isSelected || isHovered) && (
                <div className={`absolute inset-0 bg-gradient-to-br ${mood.gradient} opacity-5`} />
              )}
              <div className="flex flex-col items-center gap-3 relative z-10">
                <div className={`transition-all duration-300 ${
                  isSelected || isHovered ? 'scale-110' : 'scale-100'
                }`}>
                  <Icon 
                    className={`h-10 w-10 md:h-12 md:w-12 transition-all duration-300 ${
                      isSelected || isHovered ? mood.color : 'text-muted-foreground'
                    } ${isSelected || isHovered ? 'drop-shadow-[0_0_8px_currentColor]' : ''}`}
                    strokeWidth={isSelected || isHovered ? 2.5 : 2}
                  />
                </div>
                <span className={`text-sm md:text-base font-medium uppercase tracking-wide transition-colors duration-300 ${
                  isSelected || isHovered ? mood.color : 'text-foreground'
                }`}>
                  {mood.label}
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
