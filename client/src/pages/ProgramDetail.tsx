import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { siteData } from "@/data";
import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, Calendar, CheckCircle2, User, Info, Award, HeartPulse, DollarSign, FileText, Star, BookOpen, Heart } from "lucide-react";
import { PolaroidGallery } from "@/components/PolaroidGallery";
import { DailyRoutineTimeline } from "@/components/DailyRoutineTimeline";
import { IconCard, SectionWrapper } from "@/components/IconCard";
import NotFound from "@/pages/not-found";
import schoolFeeData from "@/content/school-fee.json";

import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

export default function ProgramDetail() {
  const [match, params] = useRoute("/programs/:id");

  if (!match) return <NotFound />;

  const program = siteData.programs?.list?.find((p) => p.id === params.id);

  if (!program) return <NotFound />;

  const isSpecialProgram = ['first-aid', 'summer-camp'].includes(program.id);

  const themeColor =
    program.id === 'nursery' ? 'text-secondary border-accent/20 bg-accent/10' :
    program.id === 'toddler' ? 'text-secondary border-primary/20 bg-primary/10' :
    program.id === 'casa' ? 'text-secondary border-secondary/20 bg-secondary/10' :
    program.id === 'first-aid' ? 'text-red-600 border-red-200 bg-red-50' :
    program.id === 'summer-camp' ? 'text-amber-600 border-amber-200 bg-amber-50' :
    'text-secondary border-primary/20 bg-primary/10';

  const themeIcon =
    program.id === 'first-aid' ? '🏥' :
    program.id === 'summer-camp' ? '☀️' :
    null;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2);
  };

  // Get fee data from school-fee.json based on program
  const programFeeMap: Record<string, { monthlyFee: string; yearlyFee: string }> = {
    nursery: schoolFeeData.longTerm.programs.find(p => p.name === "Nursery")!,
    toddler: schoolFeeData.longTerm.programs.find(p => p.name === "Toddler")!,
    casa: schoolFeeData.longTerm.programs.find(p => p.name === "Casa dei Bambini")!
  };

  const feeData = programFeeMap[program.id] || { monthlyFee: "-", yearlyFee: "-" };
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
              {themeIcon && <span className="text-lg">{themeIcon}</span>}
              {isSpecialProgram ? (program.id === 'first-aid' ? 'Workshop' : 'Holiday Program') : <><User size={16} />{program.age}</>}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-secondary">{program.name}</h1>
            <div className="flex flex-wrap gap-4 text-muted-foreground font-medium">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{isSpecialProgram ? (program.id === 'first-aid' ? 'Weekend Workshop' : 'Holiday Camp') : 'Monday - Friday'}</span>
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
                program.routine[0] && 'time' in program.routine[0] ? (
                  <DailyRoutineTimeline items={program.routine as any} />
                ) : (
                  <div className="space-y-3">
                    {program.routine.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 p-4 rounded-xl bg-white border border-primary/10 shadow-sm"
                      >
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="font-bold text-primary">{String(i + 1).padStart(2, '0')}</span>
                        </div>
                        <span className="text-foreground/80">{item}</span>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <p className="text-lg text-muted-foreground">{program.routine}</p>
              )}
            </div>

            {/* Environment */}
            {program.environment && (
              <SectionWrapper title="Prepared Environment" icon="sparkles">
                <div className="grid sm:grid-cols-2 gap-4">
                  {program.environment.map((item, i) => (
                    <IconCard key={i} icon="check" description={item} index={i} />
                  ))}
                </div>
              </SectionWrapper>
            )}

            {/* Outcomes */}
            {'outcomes' in program && (
              <SectionWrapper title="Learning Outcomes" icon="star">
                <div className="grid sm:grid-cols-2 gap-4">
                  {(program as any).outcomes.map((item: any, i: number) => {
                    const icons = ['star', 'target', 'book', 'heart', 'sparkles', 'check'] as const;
                    return (
                      <IconCard
                        key={i}
                        icon={icons[i % icons.length]}
                        title={item.title}
                        description={item.content}
                        index={i}
                      />
                    );
                  })}
                </div>
              </SectionWrapper>
            )}

            {/* Development */}
            {program.development && (
              <SectionWrapper title="Areas of Development" icon="heart">
                <div className="grid sm:grid-cols-2 gap-4">
                  {program.development.map((item, i) => (
                    <IconCard key={i} icon="check" description={item} index={i} />
                  ))}
                </div>
              </SectionWrapper>
            )}

            {/* Curriculum */}
            {'curriculum' in program && (
              <SectionWrapper title="Curriculum Areas" icon="book">
                <div className="grid sm:grid-cols-2 gap-4">
                  {(program as any).curriculum.map((item: string, i: number) => (
                    <IconCard key={i} icon="check" description={item} index={i} />
                  ))}
                </div>
              </SectionWrapper>
            )}

            {/* Gallery */}
            {'gallery' in program ? (
              <PolaroidGallery
                images={(program as any).gallery.map((img: string, i: number) => ({
                  src: img,
                  caption: ['Morning Circle', 'Art Class', 'Outdoor Play', 'Snack Time', 'Learning Together', 'Creative Play', 'Nature Walk', 'Story Time', 'Happy Moments'][i % 9]
                }))}
                title="Classroom Moments"
              />
            ) : (
              <PolaroidGallery title="Classroom Moments" />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <Card className="bg-white border-none shadow-lg sticky top-24 overflow-hidden">
              <div className={`h-2 w-full ${
                program.id === 'first-aid' ? 'bg-gradient-to-r from-red-400 to-pink-500' :
                program.id === 'summer-camp' ? 'bg-gradient-to-r from-amber-400 to-yellow-500' :
                'bg-primary'
              }`} />
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-secondary">
                  <Info size={20} />
                  Quick Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Special Program Fee Display */}
                {isSpecialProgram ? (
                  <div>
                    <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <DollarSign size={16} /> {program.id === 'first-aid' ? 'Workshop' : 'Camp'} Fee
                    </h4>
                    <div className={`space-y-3 p-4 rounded-xl border ${program.id === 'first-aid' ? 'bg-red-50 border-red-100' : 'bg-amber-50 border-amber-100'}`}>
                      <div className="text-center py-2">
                        <span className="text-2xl font-bold text-primary">
                          {(program as any).price?.amount || 'Coming Soon'}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground text-center">
                        {(program as any).price?.includes || 'Contact us for details'}
                      </p>
                      {(program as any).price?.earlyBird && (
                        <div className={`p-2 rounded-lg ${program.id === 'first-aid' ? 'bg-red-100' : 'bg-amber-100'}`}>
                          <p className={`text-sm font-bold ${program.id === 'first-aid' ? 'text-red-700' : 'text-amber-700'}`}>
                            🎉 Early Bird: IDR {(program as any).price.earlyBird}
                          </p>
                          <p className={`text-xs ${program.id === 'first-aid' ? 'text-red-600' : 'text-amber-600'}`}>
                            Until {(program as any).price.earlyBirdDeadline}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <DollarSign size={16} /> Tuition & Fees
                    </h4>
                    <div className="space-y-3 bg-secondary/5 p-4 rounded-xl border border-secondary/10">
                      <div className="grid gap-2 pb-3 border-b border-secondary/10">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Enrollment Fee</span>
                          <span className="font-bold text-secondary">IDR {schoolFeeData.enrollmentFee.amount}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Capital Levy</span>
                          <span className="font-bold text-secondary">IDR {schoolFeeData.capitalLevy.amount}</span>
                        </div>
                      </div>

                      <div className="grid gap-2 pt-1">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Monthly</span>
                          <span className="font-bold text-secondary">IDR {feeData.monthlyFee}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Yearly</span>
                          <span className="font-bold text-secondary">IDR {feeData.yearlyFee}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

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

                <div>
                  <h4 className="font-bold mb-3 text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <FileText size={16} /> {isSpecialProgram ? (program.id === 'first-aid' ? 'Workshop Info' : 'Camp Info') : 'Class Details'}
                  </h4>
                  {isSpecialProgram ? (
                    <div className="space-y-3">
                      <a
                        href="#register"
                        className={`flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-bold transition-colors shadow-sm ${
                          program.id === 'first-aid'
                            ? 'bg-gradient-to-r from-red-400 to-pink-500 hover:opacity-90 text-white'
                            : 'bg-gradient-to-r from-amber-400 to-yellow-500 hover:opacity-90 text-secondary'
                        }`}
                      >
                        <span>📝</span>
                        <span>{program.id === 'first-aid' ? 'Register for Workshop' : 'Register for Camp'}</span>
                      </a>
                      <p className="text-xs text-center text-muted-foreground">
                        {program.id === 'first-aid' ? 'Limited spots available' : 'Early bird pricing available'}
                      </p>
                    </div>
                  ) : (
                    <a
                      href={program.id === 'nursery' ? "/documents/Nursery Class.pdf" : program.id === 'toddler' ? "/documents/Toddler Class (1).pdf" : "/documents/Casa de bambini (1) (1).pdf"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-secondary text-white rounded-xl font-bold hover:bg-secondary/90 transition-colors shadow-sm"
                    >
                      <span>📄</span>
                      <span>Download {program.name} PDF</span>
                    </a>
                  )}
                </div>

                {program.teachers && (
                  <div>
                    <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Teaching Team</h4>
                    <div className="space-y-4">
                      {program.teachers.map((teacherId, i) => {
                        const teacher = siteData.team.find(t => t.id === teacherId);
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