import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Heart, CheckCircle, FileText, MessageCircle, Calendar, Phone } from "lucide-react";
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ["easeOut"] as const } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: ["easeOut"] as const } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: ["easeOut"] as const } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: ["easeOut"] as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: ["easeOut"] as const } }
};

// Animated Section Wrapper
function AnimatedSection({ children, variants, className, delay = 0 }: {
  children: React.ReactNode;
  variants: any;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

// Timeline Step Component
function TimelineStep({ step, title, description, isLast = false }: {
  step: number;
  title: string;
  description: string;
  isLast?: boolean;
}) {
  return (
    <motion.div
      className="flex gap-6 relative"
      variants={fadeInLeft}
      whileHover={{ x: 5 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-primary/20" />
      )}

      {/* Step number */}
      <motion.div
        className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg shrink-0 z-10"
        whileHover={{ scale: 1.1 }}
      >
        {step}
      </motion.div>

      {/* Content */}
      <div className="flex-grow pb-8">
        <h3 className="font-bold text-secondary text-lg mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

export default function Admission() {
  return (
    <Layout>
      {/* Hero Section */}
      <Section
        backgroundImage={natureTexture}
        overlayOpacity={0.8}
        className="pt-32 pb-16"
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <AnimatedSection variants={fadeInUp}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4">
              <Users size={16} />
              Admissions
            </div>
          </AnimatedSection>

          <AnimatedSection variants={fadeInUp} delay={0.1}>
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4 text-secondary"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Begin Your Child's Journey with Ubud Little Sunshine
            </motion.h1>
          </AnimatedSection>

          <AnimatedSection variants={fadeInUp} delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Welcome to our admissions page. We're excited to help you start this wonderful journey.
            </p>
          </AnimatedSection>
        </div>
      </Section>

      <Section
        backgroundImage={geoShapes}
        overlayOpacity={0.95}
        className="py-16"
      >
        <div className="max-w-4xl mx-auto relative z-10 space-y-12">

          {/* Introduction */}
          <AnimatedSection variants={fadeInUp}>
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Heart size={24} className="text-primary" />
                  </motion.div>
                  <div className="space-y-4">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      At Ubud Little Sunshine, we welcome children into a warm, respectful, and thoughtfully prepared Montessori environment where they can feel safe, loved, and confident to grow.
                    </p>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      Our admissions process is designed to help families understand our school values, our programs, and the best placement for each child. We believe that choosing a school is not only about finding a place to learn, but also about finding a community where children and families feel connected.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Admission Process */}
          <AnimatedSection variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-secondary mb-8 text-center">
              Our Admission Process
            </h2>

            <motion.div
              className="space-y-0"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              <TimelineStep
                step={1}
                title="Submit an Inquiry"
                description="Families may contact us through WhatsApp, email, or the website inquiry form. Our team will share basic information about the program, availability, school fees, and the next steps."
              />
              <TimelineStep
                step={2}
                title="School Visit"
                description="We invite families to visit Ubud Little Sunshine to see our environment, meet our team, and understand how our Montessori approach supports children's development."
              />
              <TimelineStep
                step={3}
                title="Application Form"
                description="Parents will be asked to complete the registration form and provide important information about the child, including age, previous school experience, health information, and family contact details."
              />
              <TimelineStep
                step={4}
                title="Child Observation or Trial"
                description="For some children, we may recommend a short observation or trial period. This helps us understand the child's readiness, needs, and the most suitable classroom placement."
              />
              <TimelineStep
                step={5}
                title="Confirmation of Enrollment"
                description="Once placement is confirmed, parents will receive enrollment details, fee information, required documents, and the child's starting date."
              />
              <TimelineStep
                step={6}
                title="First Day at School"
                description="Our team will support the child's transition with care and patience. We understand that every child adjusts differently, and we work closely with families during this important period."
                isLast
              />
            </motion.div>
          </AnimatedSection>

          {/* What Parents Need to Prepare */}
          <AnimatedSection variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                  >
                    <FileText size={24} className="text-primary" />
                  </motion.div>
                  What Parents Need to Prepare
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">
                  Before the child starts school, parents are required to complete the registration form and submit:
                </p>
                <motion.div
                  className="grid sm:grid-cols-2 gap-4"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {[
                    "Child's passport or ID copy",
                    "Parent or guardian ID copy",
                    "Emergency contact details",
                    "Health and allergy information",
                    "Previous school information, if available",
                    "Enrollment payment confirmation",
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg"
                      variants={staggerItem}
                      whileHover={{ x: 5, backgroundColor: "rgba(45, 110, 110, 0.1)" }}
                    >
                      <CheckCircle size={18} className="text-primary shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* School Placement */}
          <AnimatedSection variants={fadeInRight}>
            <Card className="bg-gradient-to-br from-secondary/5 to-primary/5">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-secondary mb-4 flex items-center gap-2">
                  <Users size={24} className="text-primary" />
                  School Placement
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Class placement is based on the child's age, developmental readiness, classroom availability, and teacher observation.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  At Ubud Little Sunshine, we understand that every child grows at their own pace. Our goal is to place each child in the environment where they can feel secure, supported, and ready to thrive.
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Short Term Admission */}
          <AnimatedSection variants={fadeInLeft}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                  <Calendar size={24} className="text-secondary" />
                  Short Term Admission
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  We also welcome short term families who are staying in Bali for a limited period.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Short term enrollment is available for families who wish to join Ubud Little Sunshine for a minimum of 1 month and a maximum of 3 months, depending on classroom availability.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This option is suitable for visiting families, temporary Bali residents, or families who would like their child to experience a warm Montessori environment during their stay.
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Fees and Availability */}
          <AnimatedSection variants={fadeInUp}>
            <Card>
              <CardContent className="p-8 text-center">
                <motion.div
                  className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <FileText size={32} className="text-primary" />
                </motion.div>
                <h2 className="text-2xl font-bold text-secondary mb-4">
                  Fees and Availability
                </h2>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto leading-relaxed">
                  School fees and availability may vary depending on the program, duration of enrollment, and classroom capacity. Families are welcome to contact our admissions team to receive the latest fee structure and available starting dates.
                </p>
                <motion.a
                  href="/school-fee"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button className="bg-primary text-secondary hover:bg-primary/90 font-bold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                    View School Fees
                  </Button>
                </motion.a>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Visit Our School - CTA */}
          <AnimatedSection variants={scaleIn}>
            <motion.div
              className="bg-gradient-to-br from-primary to-secondary text-white rounded-2xl overflow-hidden"
              whileHover={{ boxShadow: "0 25px 50px rgba(45, 110, 110, 0.4)" }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="p-8 md:p-12 text-center">
                <motion.h2
                  className="text-3xl font-bold mb-4"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Visit Our School
                </motion.h2>
                <p className="text-white/80 mb-6 max-w-2xl mx-auto leading-relaxed">
                  Choosing the right school is an important decision. We warmly invite families to visit Ubud Little Sunshine, meet our team, and experience the atmosphere of our learning environment.
                </p>
                <p className="text-white/80 mb-8">
                  Start your child's journey with Ubud Little Sunshine. We look forward to welcoming your family into our community.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a
                    href="https://wa.me/6281234567890?text=Hi! I am interested in admissions at Ubud Little Sunshine."
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="bg-white text-primary hover:bg-white/90 font-bold px-8 py-4 text-lg rounded-full shadow-lg w-full sm:w-auto">
                      <MessageCircle size={20} className="mr-2" />
                      Contact via WhatsApp
                    </Button>
                  </motion.a>
                  <motion.a
                    href="/admission/school-tour"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="bg-primary/20 text-white hover:bg-primary/30 font-bold px-8 py-4 text-lg rounded-full shadow-lg border-2 border-white/30 w-full sm:w-auto">
                      <Calendar size={20} className="mr-2" />
                      Book a School Tour
                    </Button>
                  </motion.a>
                </div>
              </CardContent>
            </motion.div>
          </AnimatedSection>

        </div>
      </Section>
    </Layout>
  );
}
