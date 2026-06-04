import { siteData } from "@/data";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsAppButton() {
  const phone = siteData.site.contact?.phone?.replace(/\D/g, "") || "6285337282662";
  const whatsappUrl = `https://wa.me/${phone}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />

      {/* Button */}
      <div className="relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg transition-transform hover:scale-110 hover:shadow-xl">
        <MessageCircle className="w-7 h-7 text-white" />
      </div>
    </a>
  );
}
