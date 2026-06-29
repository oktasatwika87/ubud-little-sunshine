import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Calendar, Clock, Check, Phone } from "lucide-react";
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

export default function EnrollmentShortTerm() {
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
            <FileText size={16} />
            Admission
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-secondary">
            Short-Term Enrollment
          </h1>
          <p className="text-lg text-muted-foreground">
            Flexible enrollment options for families visiting Bali.
          </p>
        </div>
      </Section>

      <Section
        backgroundImage={geoShapes}
        overlayOpacity={0.95}
        className="py-16"
      >
        <div className="max-w-4xl mx-auto relative z-10 space-y-8">
          {/* Short Term Info */}
          <Card className="bg-gradient-to-br from-secondary/10 to-primary/5 border-secondary/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🌴</span>
              </div>
              <h2 className="text-2xl font-bold text-secondary mb-2">
                Perfect for Families Visiting Bali
              </h2>
              <p className="text-muted-foreground text-lg">
                Our short-term enrollment allows children to experience Montessori education
                during their time in Bali, with minimum commitment and maximum flexibility.
              </p>
            </CardContent>
          </Card>

          {/* Program Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                <Calendar size={24} className="text-secondary" />
                Program Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-secondary/5 rounded-xl">
                    <h3 className="font-bold text-secondary mb-1">Duration</h3>
                    <p className="text-muted-foreground">Minimum 1 month, Maximum 3 months</p>
                  </div>
                  <div className="p-4 bg-secondary/5 rounded-xl">
                    <h3 className="font-bold text-secondary mb-1">Schedule</h3>
                    <p className="text-muted-foreground">Monday - Friday</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-secondary/5 rounded-xl">
                    <h3 className="font-bold text-secondary mb-1">Programs</h3>
                    <p className="text-muted-foreground">All programs available</p>
                  </div>
                  <div className="p-4 bg-secondary/5 rounded-xl">
                    <h3 className="font-bold text-secondary mb-1">No Enrollment Fee Required</h3>
                    <p className="text-muted-foreground">Simple monthly payment</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What's Included */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                <Check size={24} className="text-secondary" />
                What's Included
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid md:grid-cols-2 gap-3">
                {[
                  "Full Montessori curriculum access",
                  "All learning materials",
                  "Healthy snacks provided",
                  "Access to outdoor areas",
                  "Daily routine activities",
                  "Cultural integration activities",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-muted-foreground">
                    <Check size={16} className="text-secondary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Note */}
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-6">
              <p className="text-amber-800 font-medium">
                <strong>Note:</strong> Fees are paid monthly in advance and are non-refundable once the program period has started.
                No enrollment fee or capital levy is required for short-term enrollment.
              </p>
            </CardContent>
          </Card>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-secondary to-secondary/90 text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                Interested in Short-Term Enrollment?
              </h3>
              <p className="text-white/80 mb-6">
                Contact us to discuss availability and enrollment process!
              </p>
              <a
                href="https://wa.me/6281234567890?text=Hi! I am interested in short-term enrollment for my child."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-white text-secondary hover:bg-white/90 font-bold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                  <Phone size={20} className="mr-2" />
                  Contact Us
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </Section>
    </Layout>
  );
}
