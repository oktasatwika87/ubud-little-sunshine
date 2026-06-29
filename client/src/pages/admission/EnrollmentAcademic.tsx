import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, Calendar, Users, BookOpen, DollarSign, Check } from "lucide-react";
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

export default function EnrollmentAcademic() {
  return (
    <Layout>
      {/* Hero Section */}
      <Section
        backgroundImage={natureTexture}
        overlayOpacity={0.8}
        className="pt-32 pb-16"
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4">
            <ClipboardCheck size={16} />
            Admission
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-secondary">
            Enrollment for Academic Year 26/27
          </h1>
          <p className="text-lg text-muted-foreground">
            Join our Montessori community for the upcoming academic year.
          </p>
        </div>
      </Section>

      <Section
        backgroundImage={geoShapes}
        overlayOpacity={0.95}
        className="py-16"
      >
        <div className="max-w-4xl mx-auto relative z-10 space-y-8">
          {/* Enrollment Info */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">📝</span>
              </div>
              <h2 className="text-2xl font-bold text-secondary mb-2">
                Enrollment Now Open
              </h2>
              <p className="text-muted-foreground text-lg">
                Secure your child's place for Academic Year 2026/2027.
              </p>
            </CardContent>
          </Card>

          {/* Programs */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                <BookOpen size={24} className="text-primary" />
                Available Programs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { name: "Nursery Class", age: "1.5–2.5 years", time: "09:00–12:00" },
                  { name: "Toddler Class", age: "2–3 years", time: "09:00–12:00" },
                  { name: "Casa dei Bambini", age: "3–6 years", time: "08:30–12:30" },
                ].map((program, index) => (
                  <div key={index} className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <h3 className="font-bold text-secondary mb-1">{program.name}</h3>
                    <p className="text-sm text-muted-foreground">{program.age}</p>
                    <p className="text-sm text-primary font-medium">{program.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                <ClipboardCheck size={24} className="text-primary" />
                Enrollment Requirements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {[
                  "Completed enrollment form",
                  "Copy of child's birth certificate",
                  "Copy of parents' ID (KTP/Passport)",
                  "Passport-sized photos (3 pieces)",
                  "Enrollment fee payment",
                  "Medical record/immunization card",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-muted-foreground">
                    <Check size={16} className="text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Tuition Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                <DollarSign size={24} className="text-primary" />
                Tuition Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Please refer to our <a href="/school-fee" className="text-primary underline">Tuition Fee</a> page for detailed information about enrollment fees, capital levy, and monthly tuition.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" />
                  Sibling discount available
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" />
                  Flexible payment options
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-primary to-secondary text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Enroll?
              </h3>
              <p className="text-white/80 mb-6">
                Contact us to start the enrollment process!
              </p>
              <a
                href="https://wa.me/6281234567890?text=Hi! I would like to enroll my child for Academic Year 2026/2027."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-white text-primary hover:bg-white/90 font-bold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                  <span className="mr-2">💬</span>
                  Contact Us to Enroll
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </Section>
    </Layout>
  );
}
