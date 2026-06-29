import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CalendarDays, Download, Sun as SunIcon, PartyPopper, AlertCircle, CheckCircle, Clock, GraduationCap } from "lucide-react";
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

const bounceIn = {
  hidden: { opacity: 0, scale: 0.3 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 260, damping: 20 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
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

// Floating animation
const floatingAnimation = {
  y: [0, -8, 0],
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
};

export default function AcademicCalendar() {
  return (
    <Layout>
      {/* Hero Section */}
      <Section
        backgroundImage={natureTexture}
        overlayOpacity={0.8}
        className="pt-32 pb-16"
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <AnimatedSection variants={bounceIn}>
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4"
              animate={floatingAnimation}
            >
              <CalendarDays size={16} />
              Admission
            </motion.div>
          </AnimatedSection>

          <AnimatedSection variants={fadeInUp} delay={0.1}>
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4 text-secondary"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Academic Calendar
            </motion.h1>
          </AnimatedSection>

          <AnimatedSection variants={fadeInUp} delay={0.2}>
            <p className="text-lg text-muted-foreground">
              Academic Year 2026/2027
            </p>
          </AnimatedSection>
        </div>
      </Section>

      <Section
        backgroundImage={geoShapes}
        overlayOpacity={0.95}
        className="py-16"
      >
        <div className="max-w-4xl mx-auto relative z-10 space-y-8">

          {/* PDF Download Section */}
          <AnimatedSection variants={scaleIn}>
            <motion.div
              className="bg-gradient-to-br from-primary/10 to-secondary/5 border-primary/20 rounded-2xl"
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(45, 110, 110, 0.2)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <CardContent className="p-8 text-center">
                <motion.div
                  className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4"
                  animate={floatingAnimation}
                  whileHover={{ scale: 1.1, rotate: 10 }}
                >
                  <CalendarDays size={32} className="text-primary" />
                </motion.div>
                <h2 className="text-2xl font-bold text-secondary mb-2">
                  Download Full Calendar
                </h2>
                <p className="text-muted-foreground mb-6">
                  Get the complete academic calendar with all events, holidays, and important dates.
                </p>
                <motion.a
                  href="/documents/ULS-Calendar-2026-2027.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button className="bg-primary text-secondary hover:bg-primary/90 font-bold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                    <Download size={20} className="mr-2" />
                    Download Academic Calendar 2026/2027 PDF
                  </Button>
                </motion.a>
              </CardContent>
            </motion.div>
          </AnimatedSection>

          {/* School Terms */}
          <AnimatedSection variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                  <motion.span
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <GraduationCap size={24} className="text-primary" />
                  </motion.span>
                  School Terms — Academic Year 2026/2027
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <motion.div
                    className="p-4 bg-green-50 rounded-xl border border-green-200 cursor-pointer"
                    whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(34, 197, 94, 0.2)" }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <h3 className="font-bold text-secondary mb-2">School Start</h3>
                    <p className="text-muted-foreground">August 3, 2026</p>
                  </motion.div>
                  <motion.div
                    className="p-4 bg-amber-50 rounded-xl border border-amber-200 cursor-pointer"
                    whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(245, 158, 11, 0.2)" }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <h3 className="font-bold text-secondary mb-2">School Break</h3>
                    <p className="text-muted-foreground">July 27 – July 31, 2026</p>
                  </motion.div>
                </div>
                <motion.div
                  className="mt-4 p-4 bg-secondary/5 rounded-xl border border-secondary/20 cursor-pointer"
                  whileHover={{ scale: 1.01, boxShadow: "0 10px 20px rgba(45, 110, 110, 0.1)" }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <h3 className="font-bold text-secondary mb-2">New Academic Year 2026–2027 begins</h3>
                  <p className="text-muted-foreground">August 2026</p>
                </motion.div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Public Holidays & School Closed */}
          <AnimatedSection variants={fadeInLeft}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                  <motion.span
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <AlertCircle size={24} className="text-red-500" />
                  </motion.span>
                  Public Holidays & School Closed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <motion.div
                  className="grid sm:grid-cols-2 md:grid-cols-3 gap-3"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                >
                  {[
                    { date: "August 17", name: "Indonesia Independence Day" },
                    { date: "August 25", name: "Prophet's Birthday" },
                    { date: "November 4", name: "Pagerwesi Day" },
                    { date: "December 25", name: "Christmas" },
                    { date: "Dec 28 – Jan 1", name: "School Winter Break" },
                    { date: "January 4", name: "School Start" },
                    { date: "January 12–14", name: "Galungan Day" },
                    { date: "January 22", name: "Kuningan Day" },
                    { date: "February 6", name: "Chinese New Year" },
                    { date: "March 8–11", name: "Nyepi and Eid Fitri" },
                    { date: "May 2", name: "Labor Day" },
                    { date: "May 20", name: "Waisak" },
                    { date: "June 2", name: "Pagerwesi" },
                  ].map((holiday, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-red-50/50 rounded-lg border border-red-100 cursor-pointer"
                      variants={staggerItem}
                      whileHover={{ scale: 1.05, backgroundColor: "rgba(254, 226, 226, 1)" }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <motion.div
                        className="w-2 h-2 bg-red-500 rounded-full shrink-0"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      <div>
                        <p className="font-medium text-secondary text-sm">{holiday.date}</p>
                        <p className="text-xs text-muted-foreground">{holiday.name}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Summer Camps */}
          <AnimatedSection variants={fadeInRight}>
            <motion.div
              className="bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200 rounded-2xl"
              whileHover={{ boxShadow: "0 20px 40px rgba(245, 158, 11, 0.2)" }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <SunIcon size={24} className="text-amber-500" />
                    </motion.span>
                    Summer Camps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { year: "Summer Camp 2026", date: "July 6 – July 24, 2026" },
                      { year: "Summer Camp 2027", date: "July 4 – July 22, 2027" },
                    ].map((camp, index) => (
                      <motion.div
                        key={index}
                        className="p-4 bg-white rounded-xl border border-amber-200 cursor-pointer"
                        initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.5 }}
                        whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(245, 158, 11, 0.2)" }}
                      >
                        <motion.h3
                          className="font-bold text-secondary mb-2"
                          animate={{ color: ["#374151", "#d97706", "#374151"] }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          {camp.year}
                        </motion.h3>
                        <p className="text-muted-foreground">{camp.date}</p>
                        <p className="text-sm text-amber-600 mt-2">Camp in school</p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatedSection>

          {/* Important Events */}
          <AnimatedSection variants={fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-secondary flex items-center gap-2">
                  <motion.span
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                  >
                    <PartyPopper size={24} className="text-purple-500" />
                  </motion.span>
                  Important Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <motion.div
                  className="p-4 bg-purple-50 rounded-xl border border-purple-200 cursor-pointer"
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(168, 85, 247, 0.2)" }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center shrink-0"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <GraduationCap size={20} className="text-purple-600" />
                    </motion.div>
                    <div>
                      <h3 className="font-bold text-secondary">Last School Day</h3>
                      <p className="text-muted-foreground">July 1, 2026 — School Assembly</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  className="mt-4 p-4 bg-blue-50/50 rounded-xl border border-blue-100 cursor-pointer"
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Clock size={20} className="text-blue-500 shrink-0" />
                    </motion.div>
                    <p className="text-sm text-muted-foreground">
                      <strong>Note:</strong> Last payment day reminders apply monthly (see legend in PDF)
                    </p>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Calendar Color Legend */}
          <AnimatedSection variants={scaleIn}>
            <Card className="bg-gradient-to-br from-secondary/5 to-primary/5">
              <CardHeader>
                <CardTitle className="text-2xl text-secondary">
                  Calendar Color Legend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <motion.div
                  className="grid sm:grid-cols-2 md:grid-cols-4 gap-3"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                >
                  {[
                    { color: "bg-yellow-400", label: "Camp in school" },
                    { color: "bg-pink-300", label: "Weekend (school closed)" },
                    { color: "bg-purple-400", label: "School start" },
                    { color: "bg-blue-400", label: "Last payment day" },
                    { color: "bg-teal-400", label: "Public Holiday" },
                    { color: "bg-gray-400", label: "Last day of school" },
                    { color: "bg-orange-200", label: "New academic year 2026–2027" },
                    { color: "bg-yellow-100 border border-yellow-300", label: "School Break" },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-2 cursor-pointer"
                      variants={staggerItem}
                      whileHover={{ x: 5 }}
                    >
                      <motion.div
                        className={`w-4 h-4 ${item.color} rounded shrink-0`}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      />
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Contact CTA */}
          <AnimatedSection variants={fadeInUp}>
            <motion.div
              className="bg-gradient-to-br from-primary to-secondary text-white rounded-2xl"
              whileHover={{ boxShadow: "0 25px 50px rgba(45, 110, 110, 0.4)" }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="p-8 text-center">
                <motion.h3
                  className="text-2xl font-bold mb-2"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Have Questions?
                </motion.h3>
                <p className="text-white/80 mb-6">
                  Contact us for more information about the academic calendar.
                </p>
                <motion.a
                  href="https://wa.me/6281234567890?text=Hi! I have questions about the Academic Calendar 2026/2027."
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button className="bg-white text-primary hover:bg-white/90 font-bold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                    <span className="mr-2">💬</span>
                    Contact Us
                  </Button>
                </motion.a>
              </CardContent>
            </motion.div>
          </AnimatedSection>
        </div>
      </Section>
    </Layout>
  );
}
