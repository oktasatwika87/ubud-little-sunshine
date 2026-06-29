import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users, Phone } from "lucide-react";
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

export default function SchoolTour() {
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
            <Calendar size={16} />
            Admission
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-secondary">
            Book a School Tour
          </h1>
          <p className="text-lg text-muted-foreground">
            Come and see our beautiful campus and meet our dedicated teachers.
          </p>
        </div>
      </Section>

      <Section
        backgroundImage={geoShapes}
        overlayOpacity={0.95}
        className="py-16"
      >
        <div className="max-w-4xl mx-auto relative z-10 space-y-8">
          {/* Coming Soon Banner */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🏫</span>
              </div>
              <h2 className="text-2xl font-bold text-secondary mb-2">
                Schedule a Visit
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                We would love to show you around our campus and answer any questions you may have.
              </p>
            </CardContent>
          </Card>

          {/* Tour Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-secondary flex items-center gap-2">
                  <MapPin size={20} className="text-primary" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Ubud Little Sunshine<br />
                  Montessori Learning Center<br />
                  Ubud, Bali, Indonesia
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-secondary flex items-center gap-2">
                  <Clock size={20} className="text-primary" />
                  Tour Duration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Approximately 1 hour<br />
                  Available Monday - Friday<br />
                  9:00 AM - 3:00 PM
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-secondary flex items-center gap-2">
                <Users size={20} className="text-primary" />
                What to Expect
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Campus tour with our teachers
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Observe classroom activities
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Learn about our Montessori approach
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Q&A session with our team
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-primary to-secondary text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Schedule Your Tour?
              </h3>
              <p className="text-white/80 mb-6">
                Contact us to book your visit today!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/6281234567890?text=Hi! I would like to schedule a school tour."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-white text-primary hover:bg-white/90 font-bold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all w-full sm:w-auto">
                    <Phone size={20} className="mr-2" />
                    WhatsApp Us
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>
    </Layout>
  );
}
