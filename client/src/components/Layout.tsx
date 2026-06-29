import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Sun, Facebook, Instagram, Mail, Phone, MapPin, ChevronDown, Sparkles, Target, Heart, BookOpen, Users, Leaf, Baby, Flower2, Flower, Sun as SunIcon, HeartPulse, Calendar, FileText, CreditCard, ClipboardCheck, CalendarDays, ListOrdered } from "lucide-react";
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
    { href: "/about#philosophy", label: "Our Philosophy", icon: Sparkles },
    { href: "/about#mission-vision", label: "Our Mission & Vision", icon: Target },
    { href: "/about#values", label: "Our Values", icon: Heart },
    { href: "/about#history", label: "Our History", icon: BookOpen },
    { href: "/team", label: "Our Team", icon: Users },
    { href: "/montessori", label: "Montessori", icon: Leaf },
  ];

  const programsMenuItems = [
    { href: "/programs/nursery", label: "Nursery Class", icon: Baby },
    { href: "/programs/toddler", label: "Toddler Class", icon: Flower2 },
    { href: "/programs/casa", label: "Casa dei Bambini", icon: Flower },
    { href: "/programs/summer-camp", label: "Summer Camp", icon: SunIcon },
    { href: "/programs/first-aid", label: "First Aid Training", icon: HeartPulse },
  ];

  const admissionMenuItems = [
    { href: "/admission/process", label: "Admission Process", icon: ListOrdered },
    { href: "/admission/school-tour", label: "School Tour", icon: Calendar },
    { href: "/admission/enrollment-academic", label: "Enrollment for Academic 26/27", icon: ClipboardCheck },
    { href: "/admission/enrollment-short-term", label: "Enrollment for Short Term", icon: FileText },
    { href: "/academic-calendar", label: "Academic Calendar", icon: CalendarDays },
    { href: "/school-fee", label: "Tuition Fee", icon: CreditCard },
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
            <nav className="hidden md:flex items-center gap-4">
              {/* About Us Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={cn(
                      "cursor-pointer transition-all duration-200 font-bold text-sm tracking-wide flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-primary/10",
                      getNavTextColor(location.startsWith("/about") || location === "/team" || location === "/montessori")
                    )}
                  >
                    About Us
                    <ChevronDown size={14} className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64 p-2 bg-white/95 backdrop-blur-md shadow-xl border border-primary/10 rounded-xl">
                  {aboutMenuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <DropdownMenuItem key={item.href} className="rounded-lg mb-1 last:mb-0">
                        <Link href={item.href}>
                          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition-all duration-200 cursor-pointer group">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-200">
                              <Icon size={18} className="text-primary" />
                            </div>
                            <span className="font-medium text-secondary group-hover:text-primary transition-colors duration-200">{item.label}</span>
                          </div>
                        </Link>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Programs Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={cn(
                      "cursor-pointer transition-all duration-200 font-bold text-sm tracking-wide flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-primary/10",
                      getNavTextColor(location.startsWith("/programs"))
                    )}
                  >
                    Programs
                    <ChevronDown size={14} className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64 p-2 bg-white/95 backdrop-blur-md shadow-xl border border-primary/10 rounded-xl">
                  {programsMenuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <DropdownMenuItem key={item.href} className="rounded-lg mb-1 last:mb-0">
                        {item.comingSoon ? (
                          <div className="flex items-center gap-3 p-3 rounded-lg opacity-60 cursor-not-allowed">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center">
                              <Icon size={18} className="text-secondary" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-medium text-secondary">{item.label}</span>
                              <span className="text-xs text-primary font-medium">Coming Soon</span>
                            </div>
                          </div>
                        ) : (
                          <Link href={item.href}>
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition-all duration-200 cursor-pointer group">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-200">
                                <Icon size={18} className="text-primary" />
                              </div>
                              <span className="font-medium text-secondary group-hover:text-primary transition-colors duration-200">{item.label}</span>
                            </div>
                          </Link>
                        )}
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Admission Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={cn(
                      "cursor-pointer transition-all duration-200 font-bold text-sm tracking-wide flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-primary/10",
                      getNavTextColor(location.startsWith("/admission") || location.startsWith("/school-tour") || location.startsWith("/enrollment") || location.startsWith("/academic-calendar"))
                    )}
                  >
                    Admission
                    <ChevronDown size={14} className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-72 p-2 bg-white/95 backdrop-blur-md shadow-xl border border-primary/10 rounded-xl">
                  {admissionMenuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <DropdownMenuItem key={item.href} className="rounded-lg mb-1 last:mb-0 p-0">
                        <Link href={item.href}>
                          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition-all duration-200 cursor-pointer group">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-200">
                              <Icon size={18} className="text-primary" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-medium text-secondary group-hover:text-primary transition-colors duration-200">{item.label}</span>
                              {item.href === "/school-fee" && (
                                <span className="text-xs text-muted-foreground">View tuition details</span>
                              )}
                            </div>
                          </div>
                        </Link>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Partnership Link */}
              {navLinks.map((link) => (
                <NavLink key={link.href} {...link} />
              ))}

              <div className="flex gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className={cn(
                      "rounded-full px-4 font-bold shadow-sm transition-all hover:scale-105 border-2 gap-1",
                      scrolled ? "border-primary text-secondary hover:bg-primary/10" :
                      headerVariant === 'light' ? "border-white text-white hover:bg-white/10" : "border-primary text-secondary hover:bg-primary/10"
                    )}>
                      Join Us
                      <ChevronDown size={16} />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-72 p-2 bg-white/95 backdrop-blur-md shadow-xl border border-primary/10 rounded-xl">
                    <DropdownMenuItem className="rounded-lg mb-1">
                      <a href="https://form.jotform.com/info203_info_Info/schooltourappointment" target="_blank" rel="noopener noreferrer" className="w-full">
                        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition-all duration-200 group">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-200">
                            <Calendar size={18} className="text-primary" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-secondary group-hover:text-primary transition-colors duration-200">School Tour</span>
                            <span className="text-xs text-muted-foreground">Schedule a visit</span>
                          </div>
                        </div>
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="rounded-lg mb-1">
                      <a href="https://form.jotform.com/info203_info_Info/Registrationform2025-26" target="_blank" rel="noopener noreferrer" className="w-full">
                        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition-all duration-200 group">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-200">
                            <ClipboardCheck size={18} className="text-primary" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-secondary group-hover:text-primary transition-colors duration-200">Academic Year Registration</span>
                            <span className="text-xs text-muted-foreground">Register for 26/27</span>
                          </div>
                        </div>
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="rounded-lg mb-1 last:mb-0">
                      <a href="https://form.jotform.com/info203_info_Info/summercampform2025" target="_blank" rel="noopener noreferrer" className="w-full">
                        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition-all duration-200 group">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-200">
                            <SunIcon size={18} className="text-primary" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-secondary group-hover:text-primary transition-colors duration-200">Summer Camp</span>
                            <span className="text-xs text-muted-foreground">Fun summer activities</span>
                          </div>
                        </div>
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
                    {/* About Us */}
                    <div className="py-3">
                      <span className="text-xl font-bold text-secondary/50">About Us</span>
                    </div>
                    {aboutMenuItems.map((item) => (
                      <NavLink key={item.href} href={item.href} label={`  ${item.label}`} mobile />
                    ))}
                    {/* Programs */}
                    <div className="py-3">
                      <span className="text-xl font-bold text-secondary/50">Programs</span>
                    </div>
                    {programsMenuItems.map((item) => (
                      <NavLink key={item.href} href={item.href} label={`  ${item.label}`} mobile />
                    ))}
                    {/* Admission */}
                    <div className="py-3">
                      <span className="text-xl font-bold text-secondary/50">Admission</span>
                    </div>
                    {admissionMenuItems.map((item) => (
                      <NavLink key={item.href} href={item.href} label={`  ${item.label}`} mobile />
                    ))}
                    {/* Partnership */}
                    {navLinks.map((link) => (
                      <NavLink key={link.href} {...link} mobile />
                    ))}
                    <div className="flex flex-col gap-3 mt-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" className="w-full border-2 border-primary text-secondary hover:bg-primary/10 rounded-full font-bold h-12 text-lg">
                            Join Us
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-full">
                          <DropdownMenuItem>
                            <Link href="/admission/school-tour">
                              School Tour
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Link href="/admission/enrollment-academic">
                              Enrollment for Academic 26/27
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Link href="/admission/enrollment-short-term">
                              Enrollment for Short Term
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Link href="/academic-calendar">
                              Academic Calendar
                            </Link>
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
