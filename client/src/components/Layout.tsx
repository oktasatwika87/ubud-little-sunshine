import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Sun, Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { siteData } from "@/data";
import { AnnouncementBar } from "./AnnouncementBar";

interface LayoutProps {
  children: React.ReactNode;
  headerVariant?: "light" | "dark";
}

export function Layout({ children, headerVariant = "dark" }: LayoutProps) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const whatsappLink =
    "https://wa.me/6285337282662?text=Hello%20Ubud%20Little%20Sunshine%2C%20I%20would%20like%20to%20ask%20for%20more%20information.";

  // Scroll to top on location change
  useEffect(() => {
    window.scrollTo(0, 0);
    setBookingOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/montessori", label: "Montessori" },
    { href: "/programs", label: "Programs" },
    { href: "/team", label: "Team" },
  ];

  const bookingOptions = [
    {
      label: "School Tour",
      description: "",
      href: "https://form.jotform.com/info203_info_Info/schooltourappointment",
    },
    {
      label: "Academic Year",
      description: "",
      href: "https://form.jotform.com/info203_info_Info/Registrationform2025-26",
    },
    {
      label: "Summer Camp",
      description: "",
      href: "https://form.jotform.com/info203_info_Info/summercampform2025",
    },
  ];

  // Helper to get text colors based on variant and scroll state
  const getNavTextColor = (active: boolean) => {
    if (scrolled) {
      return active ? "text-secondary font-bold" : "text-secondary/70 hover:text-secondary";
    }

    // Not scrolled
    if (headerVariant === "light") {
      return active ? "text-secondary font-bold" : "text-white/90 hover:text-white drop-shadow-md";
    } else {
      return active ? "text-secondary font-bold" : "text-secondary/80 hover:text-secondary";
    }
  };

  const NavLink = ({
    href,
    label,
    mobile = false,
  }: {
    href: string;
    label: string;
    mobile?: boolean;
  }) => {
    // Handle nested routes for highlighting
    const isActive = href === "/" ? location === "/" : location.startsWith(href);

    return (
      <Link href={href}>
        <span
          onClick={() => mobile && setMobileOpen(false)}
          className={cn(
            "cursor-pointer transition-colors duration-200 font-bold",
            mobile ? "text-xl py-3 block text-secondary" : "text-sm tracking-wide",
            !mobile && getNavTextColor(isActive)
          )}
        >
          {label}
        </span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground bg-background">
      {/* Navigation */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b flex flex-col",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-border/50"
            : "bg-transparent border-transparent"
        )}
      >
        <div
          className={cn(
            "w-full transition-all duration-300",
            scrolled ? "py-3" : "py-6"
          )}
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="w-14 h-14 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                  <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                </div>

                <div className="flex flex-col">
                  <span
                    className={cn(
                      "font-display font-bold text-xl leading-tight tracking-tight transition-colors",
                      scrolled
                        ? "text-secondary"
                        : headerVariant === "light"
                          ? "text-white drop-shadow-md"
                          : "text-secondary"
                    )}
                  >
                    Ubud Little Sunshine
                  </span>

                  <span
                    className={cn(
                      "text-[10px] uppercase tracking-wider font-bold transition-colors",
                      scrolled
                        ? "text-secondary/60"
                        : headerVariant === "light"
                          ? "text-white/80 drop-shadow-md"
                          : "text-secondary/60"
                    )}
                  >
                    Montessori Learning Center
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <NavLink key={link.href} {...link} />
              ))}

              <div className="flex gap-3">
                <div className="relative">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setBookingOpen((open) => !open)}
                    className={cn(
                      "rounded-full px-6 font-bold shadow-sm transition-all hover:scale-105 border-2",
                      scrolled
                        ? "border-primary text-secondary hover:bg-primary/10"
                        : headerVariant === "light"
                          ? "border-white text-white hover:bg-white/10"
                          : "border-primary text-secondary hover:bg-primary/10"
                    )}
                  >
                    Book a Tour
                  </Button>

                  {bookingOpen && (
                    <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-primary/20 bg-white p-3 shadow-xl z-[70]">
                      <div className="mb-2 px-3 text-xs font-bold uppercase tracking-wide text-secondary/50">
                        Choose booking
                      </div>

                      <div className="flex flex-col gap-1">
                        {bookingOptions.map((option) => (
                          <a
                            key={option.href}
                            href={option.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setBookingOpen(false)}
                            className="rounded-xl px-3 py-3 transition-colors hover:bg-primary/10"
                          >
                            <span className="block font-bold text-secondary">
                              {option.label}
                            </span>
                            <span className="block text-sm text-secondary/60">
                              {option.description}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <a
                  href="https://form.jotform.com/info203_info_Info/Registrationform2025-26"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    className={cn(
                      "rounded-full px-6 font-bold shadow-lg transition-all hover:scale-105",
                      scrolled
                        ? "bg-primary text-secondary hover:bg-primary/90"
                        : headerVariant === "light"
                          ? "bg-white text-secondary hover:bg-white/90"
                          : "bg-primary text-secondary hover:bg-primary/90"
                    )}
                  >
                    Enroll Now
                  </Button>
                </a>
              </div>
            </nav>

            {/* Mobile Nav */}
            <div className="md:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={scrolled || headerVariant === "dark" ? "text-secondary" : "text-white"}
                  >
                    <Menu size={28} />
                  </Button>
                </SheetTrigger>

                <SheetContent side="right" className="w-[85%] sm:w-[350px] bg-[#FFFDF5] border-l-primary/20">
                  <div className="flex flex-col gap-6 mt-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 flex items-center justify-center">
                        <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                      </div>

                      <span className="font-display font-bold text-lg text-secondary">
                        Ubud Little Sunshine
                      </span>
                    </div>

                    {navLinks.map((link) => (
                      <NavLink key={link.href} {...link} mobile />
                    ))}

                    <div className="flex flex-col gap-3 mt-4">
                      <div className="w-full">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setBookingOpen((open) => !open)}
                          className="w-full border-2 border-primary text-secondary hover:bg-primary/10 rounded-full font-bold h-12 text-lg"
                        >
                          Book a Tour
                        </Button>

                        {bookingOpen && (
                          <div className="mt-3 rounded-2xl border border-primary/20 bg-white p-3 shadow-sm">
                            <div className="mb-2 px-3 text-xs font-bold uppercase tracking-wide text-secondary/50">
                              Choose booking
                            </div>

                            <div className="flex flex-col gap-1">
                              {bookingOptions.map((option) => (
                                <a
                                  key={option.href}
                                  href={option.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => {
                                    setBookingOpen(false);
                                    setMobileOpen(false);
                                  }}
                                  className="rounded-xl px-3 py-3 transition-colors hover:bg-primary/10"
                                >
                                  <span className="block font-bold text-secondary">
                                    {option.label}
                                  </span>
                                  <span className="block text-sm text-secondary/60">
                                    {option.description}
                                  </span>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <a
                        href="https://form.jotform.com/info203_info_Info/Registrationform2025-26"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full"
                      >
                        <Button className="w-full bg-primary text-secondary hover:bg-primary/90 rounded-full font-bold h-12 text-lg shadow-md">
                          Enroll Now
                        </Button>
                      </a>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        <AnnouncementBar />
      </header>

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Floating WhatsApp Button - only on Home */}
      {location === "/" && (
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-6 right-6 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl md:bottom-8 md:right-8"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            fill="currentColor"
            className="h-9 w-9"
          >
            <path d="M16.04 3C8.83 3 3 8.83 3 16.04c0 2.3.6 4.55 1.75 6.53L3 29l6.6-1.7a13.02 13.02 0 0 0 6.44 1.68C23.25 28.98 29.08 23.15 29.08 15.94C29.08 8.83 23.25 3 16.04 3Zm0 23.78c-2.06 0-4.08-.55-5.84-1.6l-.42-.25-3.92 1.01 1.05-3.82-.27-.44a10.78 10.78 0 0 1-1.45-5.64c0-5.99 4.86-10.85 10.85-10.85s10.85 4.86 10.85 10.85-4.86 10.74-10.85 10.74Zm5.95-8.11c-.33-.16-1.94-.96-2.24-1.07-.3-.11-.52-.16-.74.16-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.16-1.38-.51-2.63-1.62-.97-.86-1.63-1.93-1.82-2.26-.19-.33-.02-.5.14-.66.14-.14.33-.38.49-.58.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.58-.08-.16-.74-1.78-1.02-2.44-.27-.63-.54-.55-.74-.56h-.63c-.22 0-.58.08-.88.41-.3.33-1.16 1.13-1.16 2.76s1.19 3.21 1.35 3.43c.16.22 2.35 3.59 5.69 5.03.8.35 1.42.55 1.91.7.8.25 1.53.22 2.1.14.64-.1 1.94-.79 2.21-1.55.27-.77.27-1.43.19-1.57-.08-.14-.3-.22-.63-.38Z" />
          </svg>
        </a>
      )}

      {/* Footer */}
      <footer className="bg-secondary text-white py-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center text-secondary">
                <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
              </div>

              <h3 className="font-display font-bold text-2xl text-primary">
                Ubud Little Sunshine
              </h3>
            </div>

            <p className="text-white/80 text-base leading-relaxed max-w-xs font-medium">
              Nurturing independence, curiosity, and kindness in every child through the Montessori method.
            </p>

            <div className="flex gap-4 pt-4">
              <a
                href="https://www.instagram.com/ubudlittlesunshine"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all hover:scale-110"
              >
                <Instagram size={20} />
              </a>

              <a
                href="https://www.facebook.com/Ubudkidsclub"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all hover:scale-110"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-primary">
              Programs
            </h4>

            <ul className="space-y-4 text-white/80 text-base">
              <li>
                <Link href="/programs/nursery">
                  <span className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Nursery (1.5 - 2.5 yrs)
                  </span>
                </Link>
              </li>

              <li>
                <Link href="/programs/toddler">
                  <span className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Toddler (2.5 - 3.5 yrs)
                  </span>
                </Link>
              </li>

              <li>
                <Link href="/programs/casa">
                  <span className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Casa dei Bambini (3 - 6 yrs)
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-primary">
              Contact Us
            </h4>

            <ul className="space-y-4 text-white/80 text-base">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-primary">
                  <MapPin size={16} />
                </div>

                {siteData.site.contact ? (
                  <a
                    href={siteData.site.contact.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    {siteData.site.contact.address}
                  </a>
                ) : (
                  <span>Ubud, Bali, Indonesia</span>
                )}
              </li>

              <li className="flex items-center gap-4">
                <a
                  href="https://wa.me/6285337282662"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:text-primary transition-colors group"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                    <Phone size={16} />
                  </div>

                  <span>
                    {siteData.site.contact ? siteData.site.contact.phone : "+62 812 3456 7890"}
                  </span>
                </a>
              </li>

              <li className="flex items-center gap-4">
                <a
                  href={`mailto:${
                    siteData.site.contact
                      ? siteData.site.contact.email
                      : "hello@ubudlittlesunshine.com"
                  }`}
                  className="flex items-center gap-4 hover:text-primary transition-colors group"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                    <Mail size={16} />
                  </div>

                  <span>
                    {siteData.site.contact
                      ? siteData.site.contact.email
                      : "hello@ubudlittlesunshine.com"}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-white/10 text-center text-sm text-white/60 font-medium">
          © {new Date().getFullYear()} Ubud Little Sunshine Montessori Learning Center. All rights reserved.
        </div>
      </footer>
    </div>
  );
}