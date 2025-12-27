import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { siteData } from "@/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Clock, Users, DollarSign, Baby, Palette } from "lucide-react";
import nurseryImage from "@assets/generated_images/toddler_washing_hands_montessori_practical_life.png";
import toddlerImage from "@assets/generated_images/group_of_diverse_children_sitting_in_circle.png";
import casaImage from "@assets/generated_images/close_up_of_wooden_montessori_math_materials.png";

// Backgrounds
import leafPattern from "@assets/generated_images/subtle_green_leaf_pattern_background.png";
import gardenBokeh from "@assets/generated_images/blurred_sunny_garden_bokeh_background.png";

export default function Programs() {
  const images = {
    nursery: nurseryImage,
    toddler: toddlerImage,
    casa: casaImage
  };

  const fees = siteData.programs.fees;

  return (
    <Layout>
      <Section 
        backgroundImage={leafPattern}
        overlayOpacity={0.8}
        className="text-center pt-32 pb-20"
      >
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl mb-6 text-secondary font-bold">Our Programs</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            We offer three early-years Montessori programs designed to meet the developmental needs of each age group.
          </p>
        </div>
      </Section>

      <Section 
        backgroundImage={gardenBokeh}
        overlayOpacity={0.9}
      >
        <div className="grid md:grid-cols-3 gap-8 relative z-10 mb-20">
          {siteData.programs.list.map((program) => (
            <Card key={program.id} className="flex flex-col h-full hover:shadow-xl transition-all duration-300 border-none shadow-md overflow-hidden group bg-white">
              {/* Image Header */}
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-secondary/10 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={images[program.id as keyof typeof images]} 
                  alt={program.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent z-20">
                   <span className="inline-block px-3 py-1 bg-primary text-secondary text-xs font-bold rounded-full uppercase tracking-wider shadow-sm">
                      {program.age}
                   </span>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-2xl mb-2 text-secondary">{program.name}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                  <Clock size={16} className="text-primary" />
                  <span>{program.schedule}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div className="pt-2 mb-2">
                  <div className="flex items-center gap-2 mb-3">
                    <DollarSign size={16} className="text-primary" />
                    <span className="font-bold text-secondary text-sm uppercase tracking-wider">Tuition & Fees</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Enrollment (One-time)</span>
                      <span className="font-bold text-secondary">IDR {fees.enrollment}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Capital Levy (Yearly)</span>
                      <span className="font-bold text-secondary">IDR {fees.capitalLevy}</span>
                    </div>
                    <div className="border-t border-border/50 my-2 pt-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly Tuition</span>
                        <span className="font-bold text-secondary">
                          IDR {program.id === 'nursery' ? fees.nursery.monthly : fees.toddlerCasa.monthly}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed border-t border-border/50 pt-4">
                  {program.purpose}
                </p>
              </CardContent>
              <CardFooter className="pt-6 pb-8">
                <Link href={`/programs/${program.id}`} className="w-full">
                  <Button className="w-full group bg-secondary hover:bg-secondary/90 text-white rounded-xl h-12 text-lg">
                    View Details
                    <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

      </Section>

      {/* Adaptation Period Section */}
      <Section className="bg-secondary/5 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4">
              <Baby size={16} />
              New Students
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">{siteData.programs.adaptation.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-1 gap-8">
            {siteData.programs.adaptation.items.map((item, index) => (
              <Card key={index} className="border-none shadow-md bg-white overflow-hidden">
                 <CardHeader className="bg-secondary/5 pb-4 border-b border-border/50">
                   <CardTitle className="text-xl text-secondary">{item.title}</CardTitle>
                 </CardHeader>
                 <CardContent className="pt-6">
                   {Array.isArray(item.body) ? (
                     <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                       {item.body.map((line, idx) => (
                         <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                           <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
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
          </div>
        </div>
      </Section>

      {/* After Class Activities Section */}
      <Section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 text-secondary rounded-full text-sm font-bold mb-4">
              <Palette size={16} />
              Enrichment
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">{siteData.programs.afterClass.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {siteData.programs.afterClass.items.map((item, index) => (
              <Card key={index} className={`border-none shadow-md bg-white overflow-hidden ${index === 0 || index === 3 ? 'md:col-span-2' : ''} hover:shadow-lg transition-shadow`}>
                 <CardHeader className="bg-accent/5 pb-4 border-b border-border/50">
                   <CardTitle className="text-xl text-secondary">{item.title}</CardTitle>
                 </CardHeader>
                 <CardContent className="pt-6">
                   {Array.isArray(item.body) ? (
                     <ul className={`grid gap-x-8 gap-y-3 ${index === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                       {item.body.map((line, idx) => (
                         <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                           <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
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
          </div>
        </div>
      </Section>
    </Layout>
  );
}
