import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { siteData } from "@/data";
import { Button } from "@/components/ui/button";
import { X, Gift, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const SESSION_KEY = "announcementModalShown";

export function AnnouncementModal() {
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);

  const config = siteData.announcementModal;

  useEffect(() => {
    if (!config.visible || !config.image) return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    setOpen(true);
    sessionStorage.setItem(SESSION_KEY, "1");
  }, [config.visible, config.image]);

  const handleNavigate = () => {
    setOpen(false);
    if (config.link) {
      navigate(config.link);
    }
  };

  if (!config.visible || !config.image) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-0 max-w-md w-[95vw] sm:w-[420px] overflow-hidden rounded-2xl border-0 shadow-2xl">
        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {/* Image */}
        <div className="relative cursor-pointer group" onClick={handleNavigate}>
          <img
            src={config.image}
            alt={config.alt || "Announcement"}
            className="w-full h-48 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-primary text-secondary px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
            <Gift size={14} />
            <span>NEW</span>
          </div>

          {/* CTA on image */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center justify-between">
              <span className="text-white font-bold text-sm drop-shadow-md">View Details</span>
              <div className="w-8 h-8 rounded-full bg-primary text-secondary flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 bg-white">
          <h3 className="font-display font-bold text-lg text-secondary mb-1">
            Special Announcement
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            Check out our latest news and events! Click to learn more.
          </p>
          <div className="flex gap-2">
            <Button
              onClick={handleNavigate}
              className="flex-1 bg-primary hover:bg-primary/90 text-secondary font-bold rounded-full h-10 text-sm"
            >
              Learn More
            </Button>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              className="px-4 border-secondary/20 text-secondary/60 hover:text-secondary hover:border-secondary/40 rounded-full h-10 text-sm"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
