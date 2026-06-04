import { CheckCircle2, Star, Target, BookOpen, Heart, Sparkles } from "lucide-react";

interface IconCardProps {
  icon?: 'star' | 'target' | 'book' | 'heart' | 'sparkles' | 'check';
  title?: string;
  description?: string;
  index?: number;
}

const iconMap = {
  star: Star,
  target: Target,
  book: BookOpen,
  heart: Heart,
  sparkles: Sparkles,
  check: CheckCircle2,
};

const gradientMap: Record<string, string> = {
  star: "from-amber-400 to-yellow-500",
  target: "from-red-400 to-pink-500",
  book: "from-blue-400 to-indigo-500",
  heart: "from-rose-400 to-red-500",
  sparkles: "from-purple-400 to-pink-500",
  check: "from-emerald-400 to-teal-500",
};

export function IconCard({ icon = 'check', title, description, index = 0 }: IconCardProps) {
  const Icon = iconMap[icon];
  const gradient = gradientMap[icon];

  return (
    <div
      className="bg-white rounded-2xl p-5 shadow-md border border-primary/10 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 hover:animate-pop-scale cursor-pointer group"
    >
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-md group-hover:animate-wiggle transition-transform duration-300`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          {title && (
            <h3 className="font-bold text-secondary text-lg mb-2 leading-tight group-hover:text-primary transition-colors">{title}</h3>
          )}
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-secondary transition-colors">{description}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function SectionWrapper({ title, children, icon = 'star' }: { title: string; children: React.ReactNode; icon?: 'star' | 'target' | 'book' | 'heart' | 'sparkles' | 'check' }) {
  const Icon = iconMap[icon];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradientMap[icon]} flex items-center justify-center shadow-md`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-secondary">{title}</h2>
      </div>
      {children}
    </div>
  );
}