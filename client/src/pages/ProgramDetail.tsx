import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { siteData } from "@/data";
import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, Calendar, CheckCircle2, User, Info, Award, HeartPulse, DollarSign } from "lucide-react";
import NotFound from "@/pages/not-found";

// Backgrounds
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

export default function ProgramDetail() {
  const [match, params] = useRoute("/programs/:id");
  
  if (!match) return <NotFound />;

  const program = siteData.programs?.list?.find((p) => p.id === params.id);
  
  if (!program) return <NotFound />;

  const themeColor = 
    program.id === 'nursery' ? 'text-secondary border-accent/20 bg-accent/10' : 
    program.id === 'toddler' ? 'text-secondary border-primary/20 bg-primary/10' : 'text-secondary border-secondary/20 bg-secondary/10';

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2);
  };

  const fees = program.id === 'nursery' ? siteData.programs.fees.nursery : siteData.programs.fees.toddlerCasa;
  const scheduleTime = program.schedule?.split(', ')[1] ?? program.schedule;

  return (
    <Layout>
      <Section 
        backgroundImage={natureTexture}
        overlayOpacity={0.8}
        className="pt-32 pb-20"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold mb-4 ${themeColor}`}>
              <User size={16} />
              {program.age}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-secondary">{program.name}</h1>
            <div className="flex flex-wrap gap-4 text-muted-foreground font-medium">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>Monday - Friday</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{scheduleTime}</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section 
        backgroundImage={geoShapes}
        overlayOpacity={0.95}
      >
        <div className="grid lg:grid-cols-3 gap-12 relative z-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Purpose */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-secondary">Purpose</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{program.purpose}</p>
            </div>

            {/* Daily Routine */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-secondary">Daily Routine</h2>
              {Array.isArray(program.routine) ? (
                 <div className="grid sm:grid-cols-2 gap-4">
                   {program.routine.map((item, i) => (
                     <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                       <span className="font-bold text-primary/80">{String(i + 1).padStart(2, '0')}</span>
                       <span className="text-foreground/80">{item}</span>
                     </div>
                   ))}
                 </div>
              ) : (
                <p className="text-lg text-muted-foreground">{program.routine}</p>
              )}
            </div>

            {/* Environment */}
            {program.environment && (
              <div>
                <h2 className="text-2xl font-bold mb-6 text-secondary">Prepared Environment</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {program.environment.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/5">
                      <CheckCircle2 className="text-secondary shrink-0" size={20} />
                      <span className="font-medium text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Outcomes */}
            {'outcomes' in program && (
              <div>
                <h2 className="text-2xl font-bold mb-6 text-secondary">Outcomes</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {(program as any).outcomes.map((item: any, i: number) => {
                    return (
                      <Card key={i} className="border-none bg-white shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-5">
                          <h3 className="font-bold text-secondary mb-2">{item.title}</h3>
                          <p className="text-sm text-foreground/80 leading-relaxed">{item.content}</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Development Areas */}
             {program.development && (
              <div>
                <h2 className="text-2xl font-bold mb-6 text-secondary">Areas of Development</h2>
                <div className="space-y-4">
                  {program.development.map((item, i) => (
                    <Card key={i} className="border-none bg-white shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-5 font-medium text-foreground/80">
                        {item}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Curriculum for Casa */}
            {'curriculum' in program && (
              <div>
                 <h2 className="text-2xl font-bold mb-6 text-secondary">Curriculum Areas</h2>
                 <div className="space-y-4">
                   {(program as any).curriculum.map((item: string, i: number) => (
                     <Card key={i} className="border-none bg-white shadow-sm hover:shadow-md transition-shadow">
                       <CardContent className="p-5 font-medium text-foreground/80">
                         {item}
                       </CardContent>
                     </Card>
                   ))}
                 </div>
              </div>
            )}

            {/* Class Gallery */}
            {'gallery' in program && (
              <div>
                <h2 className="text-2xl font-bold mb-6 text-secondary">Classroom Moments</h2>
                <div className="columns-1 sm:columns-2 gap-4 space-y-4">
                  {(program as any).gallery.map((image: string, i: number) => (
                    <div key={i} className="break-inside-avoid overflow-hidden rounded-xl border border-border/20 shadow-sm hover:shadow-md transition-shadow">
                      <img 
                        src={image} 
                        alt={`${program.name} activity ${i + 1}`} 
                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
             <Card className="bg-white border-none shadow-lg sticky top-24 overflow-hidden">
               <div className="h-2 bg-primary w-full" />
               <CardHeader>
                 <CardTitle className="flex items-center gap-2 text-secondary">
                   <Info size={20} />
                   Quick Info
                 </CardTitle>
               </CardHeader>
               <CardContent className="space-y-6">
                 {/* Fees Section */}
                 <div>
                    <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <DollarSign size={16} /> Tuition & Fees
                    </h4>
                    <div className="space-y-3 bg-secondary/5 p-4 rounded-xl border border-secondary/10">
                      <div className="grid gap-2 pb-3 border-b border-secondary/10">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Enrollment Fee</span>
                          <span className="font-bold text-secondary">IDR {siteData.programs.fees.enrollment}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                           <span className="text-muted-foreground">Capital Levy</span>
                           <span className="font-bold text-secondary">IDR {siteData.programs.fees.capitalLevy}</span>
                        </div>
                      </div>
                      
                      <div className="grid gap-2 pt-1">
                         <div className="flex justify-between items-center text-sm">
                           <span className="text-muted-foreground">Monthly</span>
                           <span className="font-bold text-secondary">IDR {fees.monthly}</span>
                         </div>
                         <div className="flex justify-between items-center text-sm">
                           <span className="text-muted-foreground">Termly (3 mos)</span>
                           <span className="font-bold text-secondary">IDR {fees.termly}</span>
                         </div>
                         <div className="flex justify-between items-center text-sm">
                           <span className="text-muted-foreground">Semester (6 mos)</span>
                           <span className="font-bold text-secondary">IDR {fees.semester}</span>
                         </div>
                         <div className="flex justify-between items-center text-sm">
                           <span className="text-muted-foreground">Annually</span>
                           <span className="font-bold text-secondary">IDR {fees.annually}</span>
                         </div>
                      </div>
                    </div>
                 </div>

                 {program.details?.bring && (
                   <div>
                     <h4 className="font-bold mb-2 text-sm uppercase tracking-wider text-muted-foreground">What to Bring</h4>
                     <ul className="space-y-3 text-sm">
                       {program.details.bring.map((item, i) => (
                         <li key={i} className="flex items-start gap-3">
                           <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                           <span className="text-foreground/80">{item}</span>
                         </li>
                       ))}
                     </ul>
                   </div>
                 )}
                 
                 {program.details && 'toileting' in program.details && (
                   <div>
                      <h4 className="font-bold mb-2 text-sm uppercase tracking-wider text-muted-foreground">Toileting</h4>
                      <p className="text-sm text-muted-foreground">{(program.details as any).toileting}</p>
                   </div>
                 )}

                 {/* Teachers */}
                 {program.teachers && (
                   <div>
                      <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Teaching Team</h4>
                      <div className="space-y-4">
                        {program.teachers.map((teacherId, i) => {
                          // Look up the teacher by ID
                          const teacher = siteData.team.find(t => t.id === teacherId);
                          // If teacher not found (shouldn't happen if data is consistent), skip
                          if (!teacher) return null;
                          
                          return (
                          <div key={i} className="bg-muted/30 p-4 rounded-xl border border-border/50">
                            <div className="flex gap-3 mb-3">
                               <Avatar className="w-16 h-16 border-2 border-white shadow-sm">
                                 {'image' in teacher && <AvatarImage src={(teacher as any).image} className="object-cover" />}
                                 <AvatarFallback>{getInitials(teacher.name)}</AvatarFallback>
                               </Avatar>
                               <div>
                                 <p className="font-bold text-secondary text-lg">{teacher.name}</p>
                                 {'role' in teacher && <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">{(teacher as any).role}</p>}
                               </div>
                            </div>
                            
                            {'certifications' in teacher && (
                               <div className="flex flex-wrap gap-2 mb-3">
                                  {(teacher as any).certifications.map((cert: string, idx: number) => (
                                    <Badge key={idx} variant="secondary" className="bg-white hover:bg-white/80 text-secondary border border-secondary/10 shadow-sm font-normal py-1 px-2">
                                      {cert.includes("First Aid") ? <HeartPulse size={12} className="mr-1 text-red-500" /> : <Award size={12} className="mr-1 text-primary" />}
                                      {cert}
                                    </Badge>
                                  ))}
                               </div>
                            )}
                            
                            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{teacher.bio}</p>
                          </div>
                          );
                        })}
                      </div>
                   </div>
                 )}
               </CardContent>
             </Card>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
