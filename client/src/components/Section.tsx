import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "muted" | "cream" | "transparent";
  backgroundImage?: string;
  overlayOpacity?: number;
}

export function Section({ 
  children, 
  className, 
  id, 
  variant = "default", 
  backgroundImage,
  overlayOpacity = 0.9 
}: SectionProps) {
  const variants = {
    default: "bg-background",
    muted: "bg-muted/30",
    cream: "bg-[#FFFDF5]",
    transparent: "bg-transparent",
  };

  return (
    <section 
      id={id} 
      className={cn(
        "py-20 md:py-28 px-4 md:px-8 relative overflow-hidden",
        !backgroundImage && variants[variant],
        className
      )}
    >
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img 
            src={backgroundImage} 
            alt="Background" 
            className="w-full h-full object-cover"
          />
          <div 
            className={cn(
              "absolute inset-0 transition-opacity",
              variant === 'muted' ? 'bg-muted' : 'bg-background'
            )}
            style={{ opacity: overlayOpacity }}
          />
        </div>
      )}
      
      <div className="max-w-6xl mx-auto w-full relative z-10">
        {children}
      </div>
    </section>
  );
}
