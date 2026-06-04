import { useEffect, useRef, useState } from "react";
import { Check, MapPin, Calendar, Users, FileText, CreditCard, GraduationCap, PartyPopper } from "lucide-react";

interface EnrollmentStep {
  step: number;
  title: string;
  description: string;
  icon: 'tour' | 'calendar' | 'users' | 'file' | 'credit' | 'school' | 'celebrate';
}

const iconMap = {
  tour: MapPin,
  calendar: Calendar,
  users: Users,
  file: FileText,
  credit: CreditCard,
  school: GraduationCap,
  celebrate: PartyPopper,
};

const stepData: EnrollmentStep[] = [
  {
    step: 1,
    title: "School Tour",
    description: "Parents are invited to visit Ubud Little Sunshine to see the learning environment, meet the team, and learn about our Montessori programs.",
    icon: "tour"
  },
  {
    step: 2,
    title: "Trial Session",
    description: "The child will join a scheduled trial class at the school for approximately 2 hours to experience the classroom environment.",
    icon: "calendar"
  },
  {
    step: 3,
    title: "Interview Session",
    description: "Parents will have a conversation with the Founder to ensure a shared understanding of the school philosophy, expectations, and the child's needs.",
    icon: "users"
  },
  {
    step: 4,
    title: "Acceptance Letter",
    description: "After the trial and interview process, the school will send an acceptance confirmation if a place is available for the child.",
    icon: "file"
  },
  {
    step: 5,
    title: "Enrollment Fee Payment",
    description: "Parents are required to pay the enrollment fee to secure the child's spot at Ubud Little Sunshine.",
    icon: "credit"
  },
  {
    step: 6,
    title: "Tuition Fee Payment",
    description: "The tuition fee must be paid before the child's start date.",
    icon: "credit"
  },
  {
    step: 7,
    title: "Child Starts School",
    description: "Once the process is complete, the child can begin their learning journey at Ubud Little Sunshine.",
    icon: "celebrate"
  },
];

// Single step component with individual scroll animation
function EnrollmentStepItem({ item, index, isLast }: { item: EnrollmentStep; index: number; isLast: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const Icon = iconMap[item.icon];

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Allow re-animation when scrolling back up
          setTimeout(() => setHasAnimated(true), 600);
        } else if (hasAnimated) {
          // Reset when scrolled out of view (for scroll up animation)
          setIsVisible(false);
          setHasAnimated(false);
        }
      },
      { threshold: 0.3, rootMargin: "-50px" }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [hasAnimated]);

  return (
    <div
      ref={ref}
      className={`relative flex gap-6 items-start`}
    >
      {/* Step Circle with Icon - More dramatic pop */}
      <div
        className={`relative z-10 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-xl ${
          isLast
            ? "bg-gradient-to-br from-secondary to-emerald-500"
            : "bg-gradient-to-br from-primary to-yellow-400"
        } ${isVisible ? 'animate-pop-glow' : 'opacity-0'}`}
        style={{ transitionDelay: `${index * 0.08}s` }}
      >
        {isLast ? (
          <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
        ) : (
          <span className="font-bold text-secondary text-xl md:text-2xl">{item.step}</span>
        )}

        {/* Checkmark Badge - Pop after delay */}
        {!isLast && isVisible && (
          <div
            className="absolute -top-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-pop-circle"
            style={{ transitionDelay: `${index * 0.08 + 0.3}s` }}
          >
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      {/* Content Card - Slide in from left */}
      <div className={`flex-1 p-6 rounded-xl shadow-lg border-l-4 ${
        isLast
          ? "bg-gradient-to-br from-secondary/10 to-emerald-50 border-l-emerald-500"
          : "bg-white border-l-primary"
      } ${isVisible ? 'animate-slide-in' : 'opacity-0'}`}
      style={{ transitionDelay: `${index * 0.08 + 0.15}s` }}
      >
        {/* Step Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full mb-3">
          <Icon className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold text-primary uppercase tracking-wider">
            Step {item.step}
          </span>
        </div>

        {/* Title - Pop in */}
        <h3 className={`font-bold text-xl mb-2 ${isVisible ? 'animate-pop' : 'opacity-0'}`}
          style={{ transitionDelay: `${index * 0.08 + 0.3}s` }}>
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed">
          {item.description}
        </p>

        {/* Final Step Highlight */}
        {isLast && isVisible && (
          <div className="mt-4 flex items-center gap-2 text-secondary font-medium animate-pop"
            style={{ transitionDelay: `${index * 0.08 + 0.5}s` }}>
            <span className="text-2xl">🎉</span>
            <span className="text-lg">Welcome to our family!</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function EnrollmentTimeline() {
  return (
    <div className="relative">
      {/* Vertical Progress Line - Animated */}
      <div className="absolute left-6 md:left-8 top-8 bottom-8 w-1.5">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/10 to-secondary/10 rounded-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-yellow-400 to-secondary rounded-full animate-progress" />
      </div>

      {/* Steps */}
      <div className="space-y-10">
        {stepData.map((item, index) => (
          <EnrollmentStepItem
            key={item.step}
            item={item}
            index={index}
            isLast={index === stepData.length - 1}
          />
        ))}
      </div>
    </div>
  );
}