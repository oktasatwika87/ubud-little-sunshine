import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Sun, Facebook, Instagram, Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { siteData } from "@/data";
import { AnnouncementBar } from "./AnnouncementBar";
import { AnnouncementModal } from "./AnnouncementModal";

interface LayoutProps {
  children: React.ReactNode;
  headerVariant?: 'light' | 'dark'; // 'light' = white text (for dark backgrounds), 'dark' = dark text (for light backgrounds)
}

export function Layout({ children, headerVariant = 'dark' }: LayoutProps) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Scroll to top on location change
  useEffect(() => {
    window.scrollTo(0, 0);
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
    { href: "/programs", label: "Programs" },
    { href: "/school-fee", label: "School Fee" },
    { href: "/partnership", label: "Partnership" },
  ];

  // Helper to get text colors based on variant and scroll state
  const getNavTextColor = (active: boolean) => {
    if (scrolled) {
      return active ? "text-secondary font-bold" : "text-secondary/70 hover:text-secondary";
    }
    
    // Not scrolled
    if (headerVariant === 'light') {
      return active ? "text-secondary font-bold" : "text-white/90 hover:text-white drop-shadow-md";
    } else {
      return active ? "text-secondary font-bold" : "text-secondary/80 hover:text-secondary";
    }
  };

  const aboutMenuItems = [
    { href: "/about#philosophy", label: "Our Philosophy" },
    { href: "/about#mission-vision", label: "Our Mission & Vision" },
    { href: "/about#values", label: "Our Values" },
    { href: "/about#history", label: "Our History" },
    { href: "/team", label: "Our Team" },
    { href: "/montessori", label: "Montessori" },
  ];

  const NavLink = ({ href, label, mobile = false }: { href: string; label: string; mobile?: boolean }) => {
    // Handle nested routes for highlighting
    const isActive = href === "/" ? location === "/" : location.startsWith(href.split('#')[0]);
    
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
          scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-border/50" : "bg-transparent border-transparent"
        )}
      >
        <div className={cn(
          "w-full transition-all duration-300",
          scrolled ? "py-3" : "py-6"
        )}>
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="w-14 h-14 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                  <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className={cn(
                    "font-display font-bold text-xl leading-tight tracking-tight transition-colors",
                    scrolled ? "text-secondary" : headerVariant === 'light' ? "text-white drop-shadow-md" : "text-secondary"
                  )}>
                    Ubud Little Sunshine
                  </span>
                  <span className={cn(
                    "text-[10px] uppercase tracking-wider font-bold transition-colors",
                    scrolled ? "text-secondary/60" : headerVariant === 'light' ? "text-white/80 drop-shadow-md" : "text-secondary/60"
                  )}>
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
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <span
                    className={cn(
                      "cursor-pointer transition-colors duration-200 font-bold text-sm tracking-wide flex items-center gap-1",
                      getNavTextColor(location.startsWith("/about") || location === "/team" || location === "/montessori")
                    )}
                  >
                    About Us
                    <ChevronDown size={14} />
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  {aboutMenuItems.map((item) => (
                    <DropdownMenuItem key={item.href}>
                      <Link href={item.href}>
                        <span className="w-full cursor-pointer">{item.label}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <div className="flex gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className={cn(
                      "rounded-full px-4 font-bold shadow-sm transition-all hover:scale-105 border-2 gap-1",
                      scrolled ? "border-primary text-secondary hover:bg-primary/10" :
                      headerVariant === 'light' ? "border-white text-white hover:bg-white/10" : "border-primary text-secondary hover:bg-primary/10"
                    )}>
                      Book a Tour
                      <ChevronDown size={16} />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem>
                      <a href="https://form.jotform.com/info203_info_Info/schooltourappointment" target="_blank" rel="noopener noreferrer" className="w-full">
                        School Tour
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <a href="https://form.jotform.com/info203_info_Info/Registrationform2025-26" target="_blank" rel="noopener noreferrer" className="w-full">
                        Academic Year Registration
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <a href="https://form.jotform.com/info203_info_Info/summercampform2025" target="_blank" rel="noopener noreferrer" className="w-full">
                        Summer Camp
                      </a>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <a href="https://form.jotform.com/info203_info_Info/Registrationform2025-26" target="_blank" rel="noopener noreferrer">
                  <Button className={cn(
                    "rounded-full px-6 font-bold shadow-lg transition-all hover:scale-105",
                    scrolled ? "bg-primary text-secondary hover:bg-primary/90" :
                    headerVariant === 'light' ? "bg-white text-secondary hover:bg-white/90" : "bg-primary text-secondary hover:bg-primary/90"
                  )}>
                    Enroll Now
                  </Button>
                </a>
              </div>
            </nav>

            {/* Mobile Nav */}
            <div className="md:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className={scrolled || headerVariant === 'dark' ? "text-secondary" : "text-white"}>
                    <Menu size={28} />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[85%] sm:w-[350px] bg-[#FFFDF5] border-l-primary/20">
                  <div className="flex flex-col gap-6 mt-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 flex items-center justify-center">
                          <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                      </div>
                      <span className="font-display font-bold text-lg text-secondary">Ubud Little Sunshine</span>
                    </div>
                    {navLinks.map((link) => (
                      <NavLink key={link.href} {...link} mobile />
                    ))}
                    <div className="py-3">
                      <span className="text-xl font-bold text-secondary/50">About Us</span>
                    </div>
                    {aboutMenuItems.map((item) => (
                      <NavLink key={item.href} href={item.href} label={`  ${item.label}`} mobile />
                    ))}
                    <div className="flex flex-col gap-3 mt-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" className="w-full border-2 border-primary text-secondary hover:bg-primary/10 rounded-full font-bold h-12 text-lg">
                            Book a Tour
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-full">
                          <DropdownMenuItem>
                            <a href="https://form.jotform.com/info203_info_Info/schooltourappointment" target="_blank" rel="noopener noreferrer" className="w-full">
                              School Tour
                            </a>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <a href="https://form.jotform.com/info203_info_Info/Registrationform2025-26" target="_blank" rel="noopener noreferrer" className="w-full">
                              Academic Year Registration
                            </a>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <a href="https://form.jotform.com/info203_info_Info/summercampform2025" target="_blank" rel="noopener noreferrer" className="w-full">
                              Summer Camp
                            </a>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <a href="https://form.jotform.com/info203_info_Info/Registrationform2025-26" target="_blank" rel="noopener noreferrer" className="w-full">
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
        <AnnouncementModal />
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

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
              <h3 className="font-display font-bold text-2xl text-primary">Ubud Little Sunshine</h3>
            </div>
            <p className="text-white/80 text-base leading-relaxed max-w-xs font-medium">
              Nurturing independence, curiosity, and kindness in every child through the Montessori method.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="https://www.instagram.com/ubudlittlesunshine" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all hover:scale-110">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/Ubudkidsclub" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all hover:scale-110">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-primary">Programs</h4>
            <ul className="space-y-4 text-white/80 text-base">
              <li><Link href="/programs/nursery"><span className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span>Nursery (1.5 - 2.5 yrs)</span></Link></li>
              <li><Link href="/programs/toddler"><span className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span>Toddler (2.5 - 3.5 yrs)</span></Link></li>
              <li><Link href="/programs/casa"><span className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span>Casa dei Bambini (3 - 6 yrs)</span></Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-primary">Contact Us</h4>
            <ul className="space-y-4 text-white/80 text-base">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-primary">
                  <MapPin size={16} />
                </div>
                {siteData.site.contact ? (
                  <a href={siteData.site.contact.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    {siteData.site.contact.address}
                  </a>
                ) : (
                  <span>Ubud, Bali, Indonesia</span>
                )}
              </li>
              <li className="flex items-center gap-4">
                <a href="https://wa.me/6285337282662" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-primary transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                    <Phone size={16} />
                  </div>
                  <span>{siteData.site.contact ? siteData.site.contact.phone : "+62 812 3456 7890"}</span>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <a href={`mailto:${siteData.site.contact ? siteData.site.contact.email : "hello@ubudlittlesunshine.com"}`} className="flex items-center gap-4 hover:text-primary transition-colors group">
                   <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                    <Mail size={16} />
                  </div>
                  <span>{siteData.site.contact ? siteData.site.contact.email : "hello@ubudlittlesunshine.com"}</span>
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
