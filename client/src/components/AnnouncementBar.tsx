import { siteData } from "@/data";
import { X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export function AnnouncementBar() {
  // Initialize state from siteData config
  // Note: We use state to allow user to close it for the session
  const [isVisible, setIsVisible] = useState(siteData.announcement?.visible ?? false);

  if (!isVisible || !siteData.announcement) return null;

  const { text, link, linkText } = siteData.announcement;

  if (!text) return null;

  return (
    <div className={cn(
      "w-full bg-primary text-secondary px-4 py-3 relative transition-all duration-300 shadow-md",
      "animate-in slide-in-from-top-2 fade-in duration-500"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-sm md:text-base font-medium">
        <div className="flex-1 text-center md:text-left flex flex-col md:flex-row md:items-center gap-1 md:gap-3">
          <span className="font-bold">📢 New Announcement:</span>
          <span>{text}</span>
          {link && linkText && (
            <Link href={link}>
              <a className="underline hover:text-white transition-colors font-bold whitespace-nowrap">
                {linkText} →
              </a>
            </Link>
          )}
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="p-1 hover:bg-secondary/10 rounded-full transition-colors text-secondary/80 hover:text-secondary shrink-0"
          aria-label="Close announcement"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
