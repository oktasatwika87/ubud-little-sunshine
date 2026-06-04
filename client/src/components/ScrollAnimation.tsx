import { useEffect, useRef, useState } from "react";

interface ScrollAnimationProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade" | "stagger-fade";
  threshold?: number;
  delay?: number;
}

export function ScrollAnimation({
  children,
  className = "",
  animation = "fade",
  threshold = 0.1,
  delay = 0
}: ScrollAnimationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  const animationClass = animation === "stagger-fade"
    ? `animate-fade-in-stagger ${isVisible ? "is-visible" : ""}`
    : `animate-fade-in ${isVisible ? "is-visible" : ""}`;

  return (
    <div
      ref={ref}
      className={`${animationClass} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}