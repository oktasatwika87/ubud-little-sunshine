import { useEffect, useRef, useState } from "react";
import { Clock, Sun, Moon, Coffee, Play, Utensils, BookOpen, Users, Palette, Home, HandHeart } from "lucide-react";

interface TimelineItem {
  time: string;
  title: string;
  description?: string;
}

// Icon mapping based on activity content
const getActivityIcon = (title: string): { icon: typeof Sun; gradient: string; emoji: string } => {
  const titleLower = title.toLowerCase();

  // Arrival / Welcome
  if (titleLower.includes('welcoming') || titleLower.includes('arrival') || titleLower.includes('welcome')) {
    return { icon: Sun, gradient: "from-amber-400 to-yellow-500", emoji: "🌅" };
  }

  // Circle / Group activities
  if (titleLower.includes('circle') || titleLower.includes('group')) {
    return { icon: Users, gradient: "from-blue-400 to-indigo-500", emoji: "🤝" };
  }

  // Work / Montessori
  if (titleLower.includes('work') || titleLower.includes('cycle') || titleLower.includes('montessori')) {
    return { icon: Play, gradient: "from-green-400 to-emerald-500", emoji: "🎯" };
  }

  // Language / Stories
  if (titleLower.includes('language') || titleLower.includes('story') || titleLower.includes('reading') || titleLower.includes('vocabulary')) {
    return { icon: BookOpen, gradient: "from-purple-400 to-pink-500", emoji: "📚" };
  }

  // Outdoor / Play
  if (titleLower.includes('outdoor') || titleLower.includes('play') || titleLower.includes('movement') || titleLower.includes('garden')) {
    return { icon: Play, gradient: "from-green-400 to-emerald-500", emoji: "🌳" };
  }

  // Snack / Food / Lunch
  if (titleLower.includes('snack') || titleLower.includes('lunch') || titleLower.includes('food') || titleLower.includes('eating')) {
    return { icon: Utensils, gradient: "from-orange-400 to-amber-500", emoji: "🍎" };
  }

  // Practical Life / Care
  if (titleLower.includes('practical') || titleLower.includes('life') || titleLower.includes('care') || titleLower.includes('cleaning')) {
    return { icon: HandHeart, gradient: "from-teal-400 to-cyan-500", emoji: "💖" };
  }

  // Creative / Arts / Music
  if (titleLower.includes('art') || titleLower.includes('creative') || titleLower.includes('music') || titleLower.includes('craft')) {
    return { icon: Palette, gradient: "from-pink-400 to-rose-500", emoji: "🎨" };
  }

  // Reflection / Home / End of day
  if (titleLower.includes('reflection') || titleLower.includes('home') || titleLower.includes('goodbye') || titleLower.includes('end')) {
    return { icon: Moon, gradient: "from-indigo-400 to-purple-500", emoji: "🌙" };
  }

  // Default - morning/afternoon based on time
  return { icon: Sun, gradient: "from-amber-400 to-yellow-500", emoji: "✨" };
};

function TimelineItemCard({ item, index }: { item: TimelineItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const { icon: Icon, gradient, emoji } = getActivityIcon(item.title);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="relative pl-16 md:pl-20">
      {/* Icon Circle - Fun bounce with shadow */}
      <div
        className={`absolute left-0 top-0 w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br ${gradient} shadow-xl border-4 border-white ${
          isVisible ? 'animate-bounce-in' : 'opacity-0 scale-0'
        }`}
        style={{
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2)',
        }}
      >
        <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
      </div>

      {/* Emoji decoration */}
      <div
        className={`absolute -left-2 -top-2 md:left-0 md:top-0 text-xl md:text-2xl ${
          isVisible ? 'animate-float' : ''
        }`}
        style={{ animationDelay: `${index * 0.2}s` }}
      >
        {emoji}
      </div>

      {/* Content Card - Bouncy slide */}
      <div
        className={`bg-white rounded-2xl p-6 shadow-xl border-l-4 border-primary ${
          isVisible ? 'animate-slide-up-bounce' : 'opacity-0'
        }`}
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        {/* Time Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full mb-4 hover:bg-primary/20 transition-colors cursor-default">
          <Clock className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm font-bold text-primary uppercase tracking-wider">{item.time}</span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-2xl mb-3 text-secondary hover:text-primary transition-colors cursor-default">
          {item.title}
        </h3>

        {/* Description */}
        {item.description && (
          <p className="text-muted-foreground text-base leading-relaxed">
            {item.description}
          </p>
        )}
      </div>

      {/* Connecting Line - Fun dashed style */}
      {index < 9 && (
        <div className="absolute left-7 md:left-8 top-16 w-1.5 h-12 bg-gradient-to-b from-primary/40 to-transparent rounded-full" />
      )}
    </div>
  );
}

export function DailyRoutineTimeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-6 md:left-7 top-0 bottom-0 w-1.5 bg-gradient-to-b from-amber-200 via-primary to-secondary/20 rounded-full" />

      {/* Timeline Items */}
      <div className="space-y-10">
        {items.map((item, index) => (
          <TimelineItemCard key={index} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}