import { useState, useEffect, useRef } from "react";
import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { siteData } from "@/data";
import { Award, HeartPulse, Smile, GraduationCap, ShieldCheck, Users, Star, X, Mail, Phone } from "lucide-react";

import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import leafPattern from "@assets/generated_images/subtle_green_leaf_pattern_background.png";

// Elegant Monochromatic Sage Palette - Professional & Clean
const cardColors = [
  { bg: "bg-sage-50", border: "border-sage-200", accent: "text-sage-900", highlight: "from-sage-600", badge: "bg-sage-100", badgeText: "text-sage-700", icon: "bg-sage-200" },
  { bg: "bg-sage-100", border: "border-sage-200", accent: "text-sage-800", highlight: "from-sage-700", badge: "bg-sage-200", badgeText: "text-sage-800", icon: "bg-sage-300" },
  { bg: "bg-sage-50", border: "border-sage-300", accent: "text-sage-800", highlight: "from-sage-500", badge: "bg-sage-100", badgeText: "text-sage-700", icon: "bg-sage-200" },
  { bg: "bg-sage-100", border: "border-sage-300", accent: "text-sage-900", highlight: "from-sage-600", badge: "bg-sage-200", badgeText: "text-sage-800", icon: "bg-sage-300" },
  { bg: "bg-sage-50", border: "border-sage-200", accent: "text-sage-800", highlight: "from-sage-700", badge: "bg-sage-100", badgeText: "text-sage-700", icon: "bg-sage-200" },
  { bg: "bg-sage-100", border: "border-sage-300", accent: "text-sage-900", highlight: "from-sage-600", badge: "bg-sage-200", badgeText: "text-sage-800", icon: "bg-sage-300" },
];

// Profile Modal
function ProfileModal({ member, onClose }: { member: any; onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  const colorScheme = cardColors[member._index % cardColors.length];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8" onClick={onClose}>
      {/* Elegant Backdrop */}
      <div className="absolute inset-0 bg-secondary/40 backdrop-blur-md animate-fade-in" />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[95vh] overflow-hidden animate-modal-in flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image Section - Half Body */}
        <div className="relative w-full md:w-1/2 h-64 md:h-auto md:min-h-[500px] overflow-hidden">
          {'image' in member ? (
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover"
              style={{ objectPosition: "center 20%" }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-sage-400 to-sage-600 flex items-center justify-center">
              <span className="text-8xl font-bold text-white/70">{member.name.split(" ").map((n: string) => n[0]).join("")}</span>
            </div>
          )}

          {/* Elegant gradient overlay for mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />

          {/* Name overlay on image - mobile only */}
          <div className="absolute bottom-4 left-4 right-4 md:hidden">
            <h2 className="text-2xl font-bold text-white drop-shadow-xl">{member.name}</h2>
            {'role' in member && (
              <p className="text-white/90 text-sm mt-1 font-medium">{member.role}</p>
            )}
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors md:absolute md:top-6 md:right-6 md:w-12 md:h-12"
          >
            <X size={18} className="text-secondary" />
          </button>
        </div>

        {/* Content Section - Scrollable */}
        <div className="flex-1 w-full md:w-1/2 p-6 md:p-8 overflow-y-auto">
          {/* Name & Role - Desktop only */}
          <div className="hidden md:block mb-6">
            <h2 className="text-2xl lg:text-3xl font-bold text-secondary">{member.name}</h2>
            {'role' in member && (
              <p className="text-sage-600 text-base mt-1 font-medium">{member.role}</p>
            )}
            {member.program && (
              <span className="inline-block mt-3 px-4 py-1.5 bg-sage-100 text-sage-700 text-xs font-semibold rounded-full">
                {member.program}
              </span>
            )}
          </div>

          {/* Divider */}
          <div className="h-px bg-sage-200 mb-6" />

          {/* Bio */}
          <div className="mb-6">
            <h4 className="text-xs font-bold text-sage-500 uppercase tracking-widest mb-3">About</h4>
            <p className="text-secondary leading-relaxed text-sm md:text-base">{member.bio}</p>
          </div>

          {/* Certifications */}
          {member.certifications && member.certifications.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-sage-500 uppercase tracking-widest mb-3">Certifications & Training</h4>
              <div className="flex flex-wrap gap-2">
                {member.certifications.map((cert: string, idx: number) => {
                  const isFirstAid = cert.includes("First Aid");
                  return (
                    <div
                      key={idx}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm ${
                        isFirstAid
                          ? "bg-sage-100 text-sage-800 border border-sage-200"
                          : "bg-sage-50 text-sage-700 border border-sage-200"
                      }`}
                    >
                      {isFirstAid ? <HeartPulse size={14} className="text-sage-600" /> : <Award size={14} className="text-sage-500" />}
                      {cert}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Compact Team Member Card
function TeamMemberCard({ member, index, onClick }: { member: any; index: number; onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const colorScheme = cardColors[index % cardColors.length];

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <button
        onClick={onClick}
        className={`w-full text-left ${colorScheme.bg} rounded-2xl overflow-hidden border ${colorScheme.border} hover:shadow-xl transition-all duration-300 group`}
      >
        <div className="flex items-center gap-4 p-4 md:p-5">
          {/* Square Avatar with elegant border */}
          <div className="relative shrink-0">
            <div className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden shadow-lg border-2 border-white ${colorScheme.border}`}>
              {'image' in member ? (
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${colorScheme.highlight} to-sage-300 flex items-center justify-center`}>
                  <span className="text-2xl font-bold text-white">{member.name.split(" ").map((n: string) => n[0]).join("")}</span>
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className={`font-bold text-xl group-hover:text-primary transition-colors leading-tight ${colorScheme.accent}`}>
              {member.name}
            </h3>
            {'role' in member && (
              <p className="text-sm text-muted-foreground mt-0.5">{member.role}</p>
            )}
            {member.program && (
              <span className={`inline-block mt-2 px-3 py-1 ${colorScheme.badge} ${colorScheme.badgeText} text-xs font-semibold rounded-full`}>
                {member.program}
              </span>
            )}
          </div>

          {/* Arrow indicator */}
          <div className={`shrink-0 w-10 h-10 rounded-xl ${colorScheme.badge} flex items-center justify-center group-hover:${colorScheme.highlight} group-hover:text-white transition-all duration-300 group-hover:scale-110`}>
            <svg className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Certifications preview */}
        {member.certifications && member.certifications.length > 0 && (
          <div className={`px-4 md:px-5 pb-4 border-t ${colorScheme.border}`}>
            <div className="flex flex-wrap gap-1.5 pt-3">
              {member.certifications.slice(0, 2).map((cert: string, idx: number) => {
                const isFirstAid = cert.includes("First Aid");
                return (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${isFirstAid ? "bg-sage-100 text-sage-700 border border-sage-200" : "bg-sage-50 text-sage-600 border border-sage-200"}`}
                  >
                    {isFirstAid ? <HeartPulse size={12} /> : <Award size={12} />}
                    {cert.split(" ")[0]}
                  </span>
                );
              })}
              {member.certifications.length > 2 && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-white/60 text-muted-foreground">
                  +{member.certifications.length - 2}
                </span>
              )}
            </div>
          </div>
        )}
      </button>
    </div>
  );
}

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<any>(null);

  return (
    <Layout>
      {/* Hero Section */}
      <Section backgroundImage={natureTexture} overlayOpacity={0.8} className="pt-32 pb-16">
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm font-bold text-secondary shadow-lg mb-6">
            <Users size={16} />
            Our Family
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Meet Our Team
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Dedicated educators committed to nurturing every child's potential.
          </p>
        </div>
      </Section>

      {/* Team Grid */}
      <Section backgroundImage={leafPattern} overlayOpacity={0.9} className="pt-8 pb-20">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-4 md:gap-5">
            {siteData.team.map((member: any, index: number) => (
              <TeamMemberCard
                key={index}
                member={{ ...member, _index: index }}
                index={index}
                onClick={() => setSelectedMember({ ...member, _index: index })}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Values Section */}
      <Section className="bg-gradient-to-b from-slate-50 to-transparent py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full text-sm font-bold text-secondary shadow-sm mb-4">
              <Star size={16} />
              Our Values
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary">What We Stand For</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {siteData.teamPage?.culture.map((item: any, index: number) => {
              const icons = [Smile, GraduationCap, ShieldCheck];
              const gradients = [
                "from-sage-500 to-sage-700",
                "from-sage-600 to-sage-800",
                "from-sage-700 to-sage-900",
              ];
              const Icon = icons[index];

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 text-center shadow-md border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradients[index]} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-bold text-secondary mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Profile Modal */}
      {selectedMember && (
        <ProfileModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
        />
      )}
    </Layout>
  );
}