import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeartPulse, Calendar, Users, Award, Clock, MapPin, CheckCircle } from "lucide-react";
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

export default function FirstAidTraining() {
  return (
    <Layout>
      {/* Hero Section */}
      <Section
        backgroundImage={natureTexture}
        overlayOpacity={0.8}
        className="pt-32 pb-20"
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-100 text-red-700 rounded-full text-sm font-bold mb-4">
            <HeartPulse size={16} />
            Workshop
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-secondary">
            First Aid Training
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Essential Life-Saving Skills for Parents & Caregivers
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>Coming Soon!</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>Weekend Workshop</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Ubud Little Sunshine Campus</span>
            </div>
          </div>
        </div>
      </Section>

      <Section
        backgroundImage={geoShapes}
        overlayOpacity={0.95}
        className="py-16"
      >
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Coming Soon Banner */}
          <Card className="mb-12 bg-gradient-to-r from-red-50 to-pink-50 border-red-200">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🏥</span>
              </div>
              <h2 className="text-2xl font-bold text-secondary mb-2">
                Coming Soon!
              </h2>
              <p className="text-muted-foreground text-lg">
                We're preparing a comprehensive First Aid Training program for our school community.
                <br />
                Stay tuned for more details!
              </p>
            </CardContent>
          </Card>

          {/* Program Overview */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-secondary">What to Expect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg text-muted-foreground">
                Our First Aid Training workshop will equip parents, caregivers, and educators with essential
                life-saving skills tailored specifically to children's health emergencies. This comprehensive
                workshop covers everything from basic first aid to CPR.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-bold text-secondary flex items-center gap-2">
                    <Award size={18} className="text-red-500" />
                    What You'll Learn
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-red-500 shrink-0 mt-1" />
                      CPR for infants and children
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-red-500 shrink-0 mt-1" />
                      Choking response procedures
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-red-500 shrink-0 mt-1" />
                      Wound care and bandaging
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-red-500 shrink-0 mt-1" />
                      Managing medical emergencies
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-secondary flex items-center gap-2">
                    <Users size={18} className="text-red-500" />
                    Program Details
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-400 rounded-full" />
                      For parents, caregivers & educators
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-400 rounded-full" />
                      Weekend workshop format
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-400 rounded-full" />
                      Hands-on practice sessions
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-400 rounded-full" />
                      Certificate of completion
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <Card className="bg-gradient-to-br from-red-500 to-pink-500 text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                Want to Know More?
              </h3>
              <p className="text-white/80 mb-6">
                Contact us to get notified when registration opens!
              </p>
              <a
                href="https://wa.me/6281234567890?text=Hi! I'm interested in the First Aid Training program. Please send me more information."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-white text-red-600 hover:bg-white/90 font-bold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                  <span className="mr-2">💬</span>
                  Contact Us for More Info
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </Section>
    </Layout>
  );
}
