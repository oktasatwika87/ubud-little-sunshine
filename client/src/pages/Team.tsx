import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { siteData } from "@/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Award, HeartPulse, Smile, GraduationCap, ShieldCheck } from "lucide-react";

// Backgrounds
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import leafPattern from "@assets/generated_images/subtle_green_leaf_pattern_background.png";

export default function Team() {
  // Function to get initials
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2);
  };

  // Collect all team members
  const allTeamMembers = [...siteData.team].sort((a, b) => {
    // Custom sort order if needed, otherwise rely on array order in data.ts
    // For now, let's keep the order defined in siteData.team as it seems intentional (Founders first, then teachers)
    return 0;
  });

  return (
    <Layout>
      <Section className="bg-secondary/5 py-20 pt-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Our Commitment</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We are dedicated to maintaining the highest standards of care, education, and professional development.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {siteData.teamPage && siteData.teamPage.culture.map((item, index) => {
              const Icon = index === 0 ? Smile : index === 1 ? GraduationCap : ShieldCheck;
              return (
                <Card key={index} className="border-none shadow-sm hover:shadow-md transition-all bg-white text-center h-full">
                  <CardContent className="pt-8 pb-8 px-6 flex flex-col items-center h-full">
                    <div className="w-16 h-16 rounded-full bg-primary/20 text-secondary flex items-center justify-center mb-6">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-secondary mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.body}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </Section>

      <Section 
        backgroundImage={natureTexture}
        overlayOpacity={0.8}
        className="text-center pb-12"
      >
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl mb-6 text-secondary font-bold">Our Team</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Meet the dedicated educators and founders behind Ubud Little Sunshine.
          </p>
        </div>
      </Section>

      <Section 
        backgroundImage={leafPattern}
        overlayOpacity={0.9}
        className="pt-0"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {allTeamMembers.map((member, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group bg-white flex flex-col h-full">
              <div className="aspect-[3/4] w-full overflow-hidden relative">
                {'image' in member ? (
                  <img 
                    src={(member as any).image} 
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-secondary/10 flex items-center justify-center">
                    <span className="text-4xl font-bold text-secondary/30">{getInitials(member.name)}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardContent className="relative pt-6 pb-8 px-6 text-center flex-grow flex flex-col">
                <div className="space-y-2 flex-grow">
                  <h3 className="text-xl font-bold text-secondary">{member.name}</h3>
                  {'role' in member && <p className="text-sm font-bold text-primary uppercase tracking-wider">{(member as any).role}</p>}
                  
                  {/* Show program badge if available */}
                  {member.program && (
                    <Badge variant="outline" className="mb-2 bg-secondary/5 border-secondary/20 text-secondary/80">
                      {member.program}
                    </Badge>
                  )}

                  {/* Show certifications if available */}
                  {member.certifications && member.certifications.length > 0 && (
                     <div className="flex flex-wrap justify-center gap-2 my-3">
                        {member.certifications.map((cert: string, idx: number) => {
                          const isFirstAid = cert.includes("First Aid");
                          return (
                            <Badge 
                              key={idx} 
                              className={`py-1 px-3 text-xs font-bold border shadow-sm transition-colors ${
                                isFirstAid 
                                  ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100" 
                                  : "bg-[#f8cb22] text-[#1e3a2f] border-[#f8cb22] hover:bg-[#f8cb22]/90"
                              }`}
                            >
                              {isFirstAid ? <HeartPulse size={14} className="mr-1.5" /> : <Award size={14} className="mr-1.5" />}
                              {cert}
                            </Badge>
                          );
                        })}
                     </div>
                  )}

                  <p className="text-muted-foreground mt-4 leading-relaxed text-sm">
                    {member.bio}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
