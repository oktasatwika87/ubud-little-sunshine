import { siteData } from "@/data";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState, type TouchEvent } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

type AnnouncementItem = {
  id?: string;
  text?: string;
  link?: string;
  linkText?: string;
  visible?: boolean;
};

export function AnnouncementBar() {
  const rawAnnouncement = siteData.announcement as
    | AnnouncementItem
    | AnnouncementItem[]
    | undefined;

  const announcements = (
    Array.isArray(rawAnnouncement) ? rawAnnouncement : [rawAnnouncement]
  ).filter((item): item is AnnouncementItem => {
    return Boolean(item?.text) && item?.visible !== false;
  });

  const [isVisible, setIsVisible] = useState(() => announcements.length > 0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const hasMultipleAnnouncements = announcements.length > 1;

  const goToPrevious = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? announcements.length - 1 : currentIndex - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === announcements.length - 1 ? 0 : currentIndex + 1
    );
  };

  useEffect(() => {
    if (!hasMultipleAnnouncements || isPaused || !isVisible) return;

    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) =>
        currentIndex === announcements.length - 1 ? 0 : currentIndex + 1
      );
    }, 3000);

    return () => window.clearInterval(interval);
  }, [hasMultipleAnnouncements, isPaused, isVisible, announcements.length]);

  if (!isVisible || announcements.length === 0) return null;

  const activeAnnouncement = announcements[activeIndex];
  const { text, link, linkText } = activeAnnouncement;

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setTouchStart(event.touches[0].clientX);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStart === null || !hasMultipleAnnouncements) return;

    const touchEnd = event.changedTouches[0].clientX;
    const swipeDistance = touchStart - touchEnd;

    if (Math.abs(swipeDistance) > 40) {
      if (swipeDistance > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }

    setTouchStart(null);
  };

  return (
    <div
      className={cn(
        "w-full relative z-50 overflow-hidden",
        "bg-gradient-to-r from-primary via-primary to-primary/90 text-secondary",
        "px-4 py-4 md:py-5 shadow-lg border-b border-secondary/10",
        "animate-in slide-in-from-top-2 fade-in duration-500"
      )}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_35%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto flex items-center gap-3 md:gap-4">
        {hasMultipleAnnouncements && (
          <button
            onClick={goToPrevious}
            className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full bg-secondary/10 hover:bg-secondary/20 transition-colors text-secondary shrink-0"
            aria-label="Previous announcement"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-2 md:gap-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 shrink-0">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-primary shadow-sm">
                📢
              </span>
              <span className="font-display font-bold text-base md:text-lg tracking-wide">
                New Announcement
              </span>
            </div>

            <div className="hidden md:block w-px h-7 bg-secondary/25" />

            <p className="text-sm md:text-base lg:text-lg font-semibold leading-relaxed text-secondary/95">
              {text}
            </p>

            {link && (
              <Link href={link}>
                <a className="inline-flex items-center justify-center mx-auto md:mx-0 px-4 py-2 rounded-full bg-secondary text-primary text-sm font-bold shadow-md hover:bg-white hover:scale-105 transition-all whitespace-nowrap">
                  {linkText || "Read More"} →
                </a>
              </Link>
            )}
          </div>

          {hasMultipleAnnouncements && (
            <div className="mt-3 flex justify-center gap-2">
              {announcements.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    activeIndex === index
                      ? "w-8 bg-secondary"
                      : "w-2 bg-secondary/40 hover:bg-secondary/70"
                  )}
                  aria-label={`Go to announcement ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {hasMultipleAnnouncements && (
          <button
            onClick={goToNext}
            className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full bg-secondary/10 hover:bg-secondary/20 transition-colors text-secondary shrink-0"
            aria-label="Next announcement"
          >
            <ChevronRight size={20} />
          </button>
        )}

        <button
          onClick={() => setIsVisible(false)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary/10 hover:bg-secondary/20 transition-colors text-secondary/80 hover:text-secondary shrink-0"
          aria-label="Close announcement"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}