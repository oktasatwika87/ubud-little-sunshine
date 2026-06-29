import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { siteData } from "@/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Clock, DollarSign, Baby, Palette, CheckCircle, AlertCircle } from "lucide-react";
import nurseryImage from "@assets/generated_images/toddler_washing_hands_montessori_practical_life.png";
import toddlerImage from "@assets/generated_images/group_of_diverse_children_sitting_in_circle.png";
import casaImage from "@assets/generated_images/close_up_of_wooden_montessori_math_materials.png";
import placeholderImage from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";
import { EnrollmentTimeline } from "@/components/EnrollmentTimeline";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import schoolFeeData from "@/content/school-fee.json";

// Backgrounds
import leafPattern from "@assets/generated_images/subtle_green_leaf_pattern_background.png";
import gardenBokeh from "@assets/generated_images/blurred_sunny_garden_bokeh_background.png";

export default function Programs() {
  const images = {
    nursery: nurseryImage,
    toddler: toddlerImage,
    casa: casaImage,
    'first-aid': placeholderImage,
    'summer-camp': placeholderImage
  };

  // Map program IDs to school fee data
  const programFeeMap: Record<string, { monthlyFee: string; schedule: string; time: string }> = {
    nursery: schoolFeeData.longTerm.programs.find(p => p.name === "Nursery")!,
    toddler: schoolFeeData.longTerm.programs.find(p => p.name === "Toddler")!,
    casa: schoolFeeData.longTerm.programs.find(p => p.name === "Casa dei Bambini")!
  };

  // Program-specific accent colors and icons
  const programAccents: Record<string, {
    gradient: string;
    border: string;
    badge: string;
    icon: string;
    theme: string;
    barGradient: string;
  }> = {
    nursery: {
      gradient: "from-amber-100 to-orange-50",
      border: "border-amber-200",
      badge: "bg-amber-100 text-amber-700",
      icon: "🌸",
      theme: "Warm & Nurturing",
      barGradient: "from-amber-400 via-orange-400 to-amber-400"
    },
    toddler: {
      gradient: "from-green-100 to-emerald-50",
      border: "border-green-200",
      badge: "bg-green-100 text-green-700",
      icon: "🌿",
      theme: "Active & Exploring",
      barGradient: "from-green-400 via-emerald-400 to-green-400"
    },
    casa: {
      gradient: "from-blue-100 to-indigo-50",
      border: "border-blue-200",
      badge: "bg-blue-100 text-blue-700",
      icon: "🌳",
      theme: "Learning & Growing",
      barGradient: "from-blue-400 via-indigo-400 to-blue-400"
    },
    'first-aid': {
      gradient: "from-red-100 to-pink-50",
      border: "border-red-200",
      badge: "bg-red-100 text-red-700",
      icon: "🏥",
      theme: "Essential Skills",
      barGradient: "from-red-400 via-pink-400 to-red-400"
    },
    'summer-camp': {
      gradient: "from-amber-100 to-yellow-50",
      border: "border-amber-200",
      badge: "bg-amber-100 text-amber-700",
      icon: "☀️",
      theme: "Fun & Adventure",
      barGradient: "from-amber-400 via-yellow-400 to-amber-400"
    }
  };

  // Check if it's a special program (not regular Montessori)
  const isSpecialProgram = (id: string) => ['first-aid', 'summer-camp'].includes(id);

  // Get accent or fallback
  const getAccent = (id: string) => programAccents[id] || {
    gradient: "from-gray-100 to-gray-50",
    border: "border-gray-200",
    badge: "bg-gray-100 text-gray-700",
    icon: "📚",
    theme: "Program",
    barGradient: "from-gray-400 to-gray-500"
  };

  return (
    <Layout>
      <Section
        backgroundImage={leafPattern}
        overlayOpacity={0.8}
        className="text-center pt-32 pb-20"
      >
        <ScrollAnimation animation="fade" className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4">
            <Baby size={16} />
            Our Programs
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Nurturing Young Minds</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We offer three early-years Montessori programs designed to meet the developmental needs of each age group.
          </p>
        </ScrollAnimation>
      </Section>

      <Section
        backgroundImage={gardenBokeh}
        overlayOpacity={0.9}
      >
        <div className="grid md:grid-cols-3 gap-8 relative z-10 mb-20">
          {siteData.programs.list.map((program, index) => {
            const accent = getAccent(program.id);
            const feeData = programFeeMap[program.id];
            const isSpecial = isSpecialProgram(program.id);

            return (
              <ScrollAnimation key={program.id} animation="fade" className="relative">
                {/* Decorative corner accent */}
                <div className={`absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-bl ${
                  program.id === 'first-aid' ? 'from-red-200/30' :
                  program.id === 'summer-camp' ? 'from-amber-200/30' :
                  program.id === 'nursery' ? 'from-amber-200/30' :
                  program.id === 'toddler' ? 'from-green-200/30' :
                  'from-blue-200/30'
                } to-transparent rounded-bl-full z-0`} />

                <Card className="flex flex-col h-full transition-all duration-300 border-none shadow-lg overflow-hidden group bg-white hover:shadow-xl relative">
                  {/* Top decorative bar with gradient */}
                  <div className={`h-1.5 bg-gradient-to-r ${accent.barGradient}`} />

                  {/* Image Header with Enhanced Overlay */}
                  <div className="h-56 overflow-hidden relative">
                    {/* Gradient overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent z-10" />
                    <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent z-10" />

                    <img
                      src={images[program.id as keyof typeof images]}
                      alt={program.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Top-left theme badge */}
                    <div className={`absolute top-4 left-4 z-20 px-3 py-1.5 rounded-full backdrop-blur-md ${accent.badge} text-xs font-bold shadow-lg flex items-center gap-1.5`}>
                      <span>{accent.icon}</span>
                      <span>{accent.theme}</span>
                    </div>

                    {/* Age badge at bottom */}
                    <div className="absolute bottom-4 left-4 z-20">
                      <span className="inline-block px-4 py-2 bg-white/95 backdrop-blur-sm text-secondary text-sm font-bold rounded-full shadow-lg">
                        {program.age}
                      </span>
                    </div>

                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                  </div>

                  <CardHeader className="relative -mt-2">
                    {/* Icon badge */}
                    <div className={`absolute -top-6 right-4 w-12 h-12 rounded-full bg-gradient-to-br ${accent.barGradient} shadow-lg flex items-center justify-center text-white text-xl`}>
                      {accent.icon}
                    </div>

                    <CardTitle className="text-2xl mb-2 text-secondary pr-10">{program.name}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                      <Clock size={16} className="text-primary" />
                      <span>{program.schedule}</span>
                    </div>
                  </CardHeader>

                  <CardContent className="flex-grow space-y-4">
                    {/* Special Program Fee Display */}
                    {isSpecial ? (
                      <div className={`pt-2 mb-2 p-4 rounded-xl bg-gradient-to-br ${accent.gradient} border ${accent.border}`}>
                        <div className="flex items-center gap-2 mb-4">
                          <DollarSign size={18} className="text-secondary" />
                          <span className="font-bold text-secondary text-sm uppercase tracking-wider">
                            {program.id === 'first-aid' ? 'Workshop Fee' : 'Camp Fee'}
                          </span>
                        </div>
                        <div className="text-center py-2">
                          <span className="text-2xl font-bold text-primary">
                            {(program as any).price?.amount || 'Coming Soon'}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground text-center">
                          {(program as any).price?.includes || 'Contact us for details'}
                        </p>
                      </div>
                    ) : (
                      <div className={`pt-2 mb-2 p-4 rounded-xl bg-gradient-to-br ${accent.gradient} border ${accent.border}`}>
                        <div className="flex items-center gap-2 mb-4">
                          <DollarSign size={18} className="text-secondary" />
                          <span className="font-bold text-secondary text-sm uppercase tracking-wider">Tuition & Fees</span>
                        </div>

                        {/* Fee items */}
                        <div className="space-y-3">
                          {[
                            { label: "Enrollment", value: schoolFeeData.enrollmentFee.amount, highlight: false },
                            { label: "Capital Levy", value: schoolFeeData.capitalLevy.amount, highlight: false },
                            { label: "Monthly", value: feeData?.monthlyFee || '-', highlight: true }
                          ].map((fee) => (
                            <div
                              key={fee.label}
                              className={`flex justify-between items-center p-2 rounded-lg ${fee.highlight ? 'bg-white/60' : 'hover:bg-white/40'} transition-colors`}
                            >
                              <span className={`text-sm ${fee.highlight ? 'text-secondary font-medium' : 'text-muted-foreground'}`}>
                                {fee.label}
                                {fee.highlight && <span className="text-xs text-primary ml-1">(Best Value)</span>}
                              </span>
                              <span className={`font-bold ${fee.highlight ? 'text-primary text-base' : 'text-secondary'}`}>
                                IDR {fee.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Purpose with fade effect */}
                    <div className="relative">
                      <div className="absolute -left-2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary/30 rounded-full" />
                      <p className="text-muted-foreground leading-relaxed pl-4 line-clamp-3">
                        {program.purpose}
                      </p>
                    </div>

                    {/* Read More Button */}
                    <div className="pt-2">
                      <Link href={`/programs/${program.id}`} className={`inline-flex items-center gap-1.5 text-sm font-bold transition-colors ${
                        isSpecial
                          ? 'text-primary hover:text-primary/80'
                          : program.id === 'nursery'
                          ? 'text-amber-600 hover:text-amber-700'
                          : program.id === 'toddler'
                          ? 'text-green-600 hover:text-green-700'
                          : 'text-blue-600 hover:text-blue-700'
                      }`}>
                        Read More
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </CardContent>

                  <CardFooter className="pt-4 pb-6 relative">
                    {/* Decorative dots */}
                    <div className="absolute -bottom-2 left-6 flex gap-1">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSpecial
                              ? 'bg-primary'
                              : program.id === 'nursery'
                              ? 'bg-amber-400'
                              : program.id === 'toddler'
                              ? 'bg-green-400'
                              : 'bg-blue-400'
                          }`}
                        />
                      ))}
                    </div>

                    <Link href={`/programs/${program.id}`} className="w-full">
                      <Button className={`w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-base shadow-md transition-all duration-300 ${
                        program.id === 'first-aid'
                          ? 'bg-gradient-to-r from-red-400 to-pink-500 hover:shadow-lg hover:shadow-red-200 text-white'
                          : program.id === 'summer-camp'
                          ? 'bg-gradient-to-r from-amber-400 to-yellow-500 hover:shadow-lg hover:shadow-amber-200 text-secondary'
                          : program.id === 'nursery'
                          ? 'bg-gradient-to-r from-amber-400 to-orange-400 hover:shadow-lg hover:shadow-amber-200 text-secondary'
                          : program.id === 'toddler'
                          ? 'bg-gradient-to-r from-green-400 to-emerald-500 hover:shadow-lg hover:shadow-green-200 text-white'
                          : 'bg-gradient-to-r from-blue-400 to-indigo-500 hover:shadow-lg hover:shadow-blue-200 text-white'
                      }`}>
                        View Program Details
                        <ArrowRight size={18} />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </ScrollAnimation>
            );
          })}
        </div>
      </Section>

      {/* Adaptation Period Section */}
      <Section className="bg-gradient-to-b from-secondary/5 to-transparent py-20">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade" className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4">
              <Baby size={16} />
              New Students
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">{siteData.programs.adaptation.title}</h2>
          </ScrollAnimation>

          <ScrollAnimation animation="stagger-fade" className="space-y-6">
            {siteData.programs.adaptation.items.map((item, index) => (
              <Card key={index} className="border-none shadow-md bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="bg-gradient-to-r from-secondary/10 to-transparent pb-4 border-b border-border/50 relative">
                  <div className="absolute -top-1 left-0 w-1 h-12 bg-gradient-to-b from-primary to-secondary rounded-r-full" />
                  <CardTitle className="text-xl text-secondary pl-3">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  {Array.isArray(item.body) ? (
                    <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                      {item.body.map((line, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                          <span className="leading-relaxed">{line.replace(/\*\*(.*?)\*\*/g, '$1')}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-lg text-muted-foreground leading-relaxed">{item.body}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </ScrollAnimation>
        </div>
      </Section>

      {/* After Class Activities Section */}
      <Section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade" className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 text-secondary rounded-full text-sm font-bold mb-4">
              <Palette size={16} />
              Enrichment
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">{siteData.programs.afterClass.title}</h2>
          </ScrollAnimation>

          <ScrollAnimation animation="stagger-fade" className="grid md:grid-cols-2 gap-8">
            {siteData.programs.afterClass.items.map((item, index) => (
              <Card key={index} className={`border-none shadow-md bg-white overflow-hidden hover:shadow-lg transition-all duration-300 h-full ${index === 0 || index === 3 ? "md:col-span-2" : ""}`}>
                <CardHeader className="bg-accent/5 pb-4 border-b border-border/50 relative">
                  <div className="absolute -top-1 left-0 w-1 h-12 bg-gradient-to-b from-primary to-accent rounded-r-full" />
                  <CardTitle className="text-xl text-secondary pl-3">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  {Array.isArray(item.body) ? (
                    <ul className={`grid gap-x-8 gap-y-3 ${index === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                      {item.body.map((line, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                          <span className="leading-relaxed">
                            {line.includes('**') ? (
                              <>
                                <strong className="text-secondary">{line.split('**')[1]}</strong>
                                {line.split('**')[2]}
                              </>
                            ) : (
                              line
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-lg text-muted-foreground leading-relaxed">{item.body}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </ScrollAnimation>
        </div>
      </Section>

      {/* Enrollment Process Section */}
      <Section className="bg-gradient-to-b from-[#FFFDF5] to-primary/5 py-20">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade" className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4">
              <CheckCircle size={16} />
              How to Enroll
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Enrollment Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Follow these steps to join our Montessori community
            </p>
          </ScrollAnimation>

          <ScrollAnimation animation="fade">
            <EnrollmentTimeline />
          </ScrollAnimation>

          {/* Important Note */}
          <ScrollAnimation animation="fade" className="mt-10 p-6 bg-secondary/5 rounded-2xl border border-secondary/20 shadow-md">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-secondary/90 font-bold mb-1">Important Note</p>
                <p className="text-secondary/70 leading-relaxed">
                  A place is only secured once the enrollment fee has been received by the school.
                </p>
              </div>
            </div>
          </ScrollAnimation>

          {/* Download Handbook */}
          <ScrollAnimation animation="fade" className="mt-8 flex justify-center">
            <a
              href="/documents/ULS Parent Hand Book 2627.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-white rounded-full font-bold shadow-lg hover:bg-secondary/90 hover:shadow-xl transition-all duration-300"
            >
              <span className="text-xl">📄</span>
              <span>Download Parent Handbook</span>
            </a>
          </ScrollAnimation>
        </div>
      </Section>
    </Layout>
  );
}