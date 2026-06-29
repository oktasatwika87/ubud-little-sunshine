import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sun as SunIcon, Calendar, Clock, MapPin, Download, MessageCircle, Check } from "lucide-react";
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ["easeOut"] as const } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: ["easeOut"] as const } }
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

// Pricing Table Component
function PricingTable({ title, type, items }: { title: string; type: "full" | "half"; items: { duration: string; schedule: string; includes: string; price: string }[] }) {
  return (
    <Card className={type === "full" ? "border-amber-200" : "border-blue-200"}>
      <CardHeader>
        <CardTitle className={`text-xl flex items-center gap-2 ${type === "full" ? "text-amber-700" : "text-blue-700"}`}>
          <Clock size={20} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={type === "full" ? "bg-amber-50" : "bg-blue-50"}>
                <th className="text-left p-3 font-bold text-sm">Duration</th>
                <th className="text-left p-3 font-bold text-sm">Schedule</th>
                <th className="text-left p-3 font-bold text-sm">Includes</th>
                <th className="text-right p-3 font-bold text-sm">Price</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <motion.tr
                  key={index}
                  className={index % 2 === 0 ? "bg-white" : type === "full" ? "bg-amber-50/50" : "bg-blue-50/50"}
                  whileHover={{ backgroundColor: type === "full" ? "rgba(251, 191, 36, 0.2)" : "rgba(59, 130, 246, 0.1)" }}
                >
                  <td className="p-3 font-medium text-sm">{item.duration}</td>
                  <td className="p-3 text-sm text-muted-foreground">{item.schedule}</td>
                  <td className="p-3 text-sm text-muted-foreground">{item.includes}</td>
                  <td className="p-3 text-right font-bold text-sm">{item.price}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

// Weekly Schedule Component
function WeekSchedule({ week, accent, theme, schedule }: { week: number; accent: string; theme: string; schedule: { day: string; theme: string; activities: string }[] }) {
  const accentColors: Record<string, { bg: string; border: string; text: string }> = {
    green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
    blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
    orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700" },
  };

  const colors = accentColors[accent] || accentColors.green;

  return (
    <Card className={`${colors.bg} border-${accent}`}>
      <CardHeader>
        <CardTitle className={`text-xl ${colors.text} flex items-center gap-2`}>
          <span className="text-2xl">
            {week === 1 ? "🌿" : week === 2 ? "🌊" : "🎨"}
          </span>
          Week {week} — {theme}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white/50">
                <th className="text-left p-2 font-bold text-sm">Day</th>
                <th className="text-left p-2 font-bold text-sm">Theme</th>
                <th className="text-left p-2 font-bold text-sm">Activities</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((item, index) => (
                <motion.tr
                  key={index}
                  className={index % 2 === 0 ? "bg-white/70" : "bg-transparent"}
                  whileHover={{ x: 3 }}
                >
                  <td className="p-2 font-medium text-sm">{item.day}</td>
                  <td className={`p-2 font-bold text-sm ${colors.text}`}>{item.theme}</td>
                  <td className="p-2 text-sm text-muted-foreground">{item.activities}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SummerCamp() {
  const fullDayItems = [
    { duration: "Daily", schedule: "09:00-15:00", includes: "Snack, lunch, material", price: "IDR 900,000" },
    { duration: "1 Week", schedule: "09:00-15:00", includes: "Snack, lunch, material", price: "IDR 4,000,000" },
    { duration: "2 Weeks", schedule: "09:00-15:00", includes: "Snack, lunch, material", price: "IDR 7,500,000" },
    { duration: "3 Weeks", schedule: "09:00-15:00", includes: "Snack, lunch, material, field trip", price: "IDR 9,500,000" },
  ];

  const halfDayItems = [
    { duration: "Daily", schedule: "09:00-12:00", includes: "Snack, material", price: "IDR 700,000" },
    { duration: "1 Week", schedule: "09:00-12:00", includes: "Snack, material", price: "IDR 3,000,000" },
    { duration: "2 Weeks", schedule: "09:00-12:00", includes: "Snack, material", price: "IDR 5,500,000" },
    { duration: "3 Weeks", schedule: "09:00-12:00", includes: "Snack, material", price: "IDR 7,000,000" },
  ];

  const week1Schedule = [
    { day: "Monday", theme: "Messy Mud Day", activities: "Mud play, nature sensory hunt, muddy relay games" },
    { day: "Tuesday", theme: "Creative Art Day", activities: "Hat painting, jewelry making, canvas painting, fashion walk" },
    { day: "Wednesday", theme: "Science & Cooking Day", activities: "Volcano experiment, fireless cooking, bubble science" },
    { day: "Thursday", theme: "Movie & Celebration Day", activities: "Movie day, popcorn picnic, carnival games, craft" },
    { day: "Friday", theme: "Outdoor Adventure Day", activities: "Field trip, picnic, outdoor games" },
  ];

  const week2Schedule = [
    { day: "Monday", theme: "Ocean Explorer Day", activities: "Ocean sensory bin, fish craft, shell painting, water games" },
    { day: "Tuesday", theme: "Mini Chef Day", activities: "Fireless cooking, cupcake decorating, fruit skewers, chef roleplay" },
    { day: "Wednesday", theme: "Dino & Science Day", activities: "Dinosaur excavation, slime making, science experiments, fossil craft" },
    { day: "Thursday", theme: "Camping Adventure Day", activities: "Tent building, flashlight games, pretend campfire, storytelling" },
    { day: "Friday", theme: "Pajama Movie Party", activities: "Pajama day, movie time, pillow games, friendship bracelet making" },
  ];

  const week3Schedule = [
    { day: "Monday", theme: "Nature Artist Day", activities: "Leaf printing, rock painting, flower collage, outdoor painting" },
    { day: "Tuesday", theme: "Fashion & Jewelry Day", activities: "Tote bag painting, necklace making, DIY accessories, mini runway" },
    { day: "Wednesday", theme: "Splash Water Day", activities: "Water relay, sponge games, balloon toss, bubble party" },
    { day: "Thursday", theme: "Amazing Race Day", activities: "Team challenges, obstacle course, treasure hunt, picnic lunch" },
    { day: "Friday", theme: "Summer Festival Party", activities: "Talent show, dance party, certificate ceremony, farewell celebration" },
  ];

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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-bold mb-4">
              <SunIcon size={16} />
              Holiday Program
            </div>
          </AnimatedSection>

          <AnimatedSection variants={fadeInUp} delay={0.1}>
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4 text-secondary"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Summer Camp 2026
            </motion.h1>
          </AnimatedSection>

          <AnimatedSection variants={fadeInUp} delay={0.2}>
            <p className="text-xl text-muted-foreground mb-6">
              Fun-filled weeks of adventure, creativity, and discovery
            </p>
          </AnimatedSection>

          <AnimatedSection variants={fadeInUp} delay={0.3}>
            <div className="flex flex-wrap justify-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-amber-600" />
                <span>July 6–24, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-amber-600" />
                <span>Full Day: 09:00–15:00 | Half Day: 09:00–12:00</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-amber-600" />
                <span>Ubud Little Sunshine Campus</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Section>

      <Section
        backgroundImage={geoShapes}
        overlayOpacity={0.95}
        className="py-16"
      >
        <div className="max-w-5xl mx-auto relative z-10 space-y-12">

          {/* Pricing Flyer Image */}
          <AnimatedSection variants={scaleIn}>
            <motion.div
              className="rounded-2xl overflow-hidden shadow-lg"
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <img
                src="/images/summer-camp/summer-camp-pricing-2026.jpeg"
                alt="Summer Camp 2026 Pricing Flyer"
                className="w-full"
              />
            </motion.div>
          </AnimatedSection>

          {/* Program Options */}
          <AnimatedSection variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-secondary mb-8 text-center">
              Program Options
            </h2>
          </AnimatedSection>

          {/* Full Day */}
          <AnimatedSection variants={fadeInUp}>
            <PricingTable title="Full Day (09:00 - 15:00)" type="full" items={fullDayItems} />
          </AnimatedSection>

          {/* Half Day */}
          <AnimatedSection variants={fadeInUp}>
            <PricingTable title="Half Day (09:00 - 12:00)" type="half" items={halfDayItems} />
          </AnimatedSection>

          {/* Schedule Note */}
          <AnimatedSection variants={fadeInUp}>
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Check size={20} className="text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-800">
                    <strong>Note:</strong> Week 1: July 6–10 | Week 2: July 13–17 | Week 3: July 20–24
                    <br />
                    <span className="text-amber-600 font-medium">Field trip included in Week 3.</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Weekly Schedule Flyer Image Placeholder */}
          <AnimatedSection variants={scaleIn}>
            <motion.div
              className="rounded-2xl overflow-hidden border-2 border-dashed border-amber-300 bg-amber-50/50"
              whileHover={{ borderColor: "rgba(245, 158, 11, 0.5)" }}
            >
              <img
                src="/images/summer-camp/summer-camp-schedule-2026.jpeg"
                alt="Summer Camp 2026 Schedule Flyer"
                className="w-full"
              />
            </motion.div>
          </AnimatedSection>

          {/* Weekly Schedule */}
          <AnimatedSection variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-secondary mb-8 text-center">
              Weekly Schedule
            </h2>
          </AnimatedSection>

          <motion.div
            className="space-y-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div variants={staggerItem}>
              <WeekSchedule week={1} accent="green" theme="Fun & Messy Adventure" schedule={week1Schedule} />
            </motion.div>

            <motion.div variants={staggerItem}>
              <WeekSchedule week={2} accent="blue" theme="Little Explorers Camp" schedule={week2Schedule} />
            </motion.div>

            <motion.div variants={staggerItem}>
              <WeekSchedule week={3} accent="orange" theme="Creative Summer Festival" schedule={week3Schedule} />
            </motion.div>
          </motion.div>

          {/* Schedule Note */}
          <AnimatedSection variants={fadeInUp}>
            <Card className="bg-secondary/5 border-secondary/20">
              <CardContent className="p-4 text-center">
                <p className="text-muted-foreground">
                  <strong>Note:</strong> Full Day: 09:00–15:00 | Half Day: 09:00–12:00
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Closing CTA */}
          <AnimatedSection variants={scaleIn}>
            <motion.div
              className="bg-gradient-to-br from-amber-400 to-yellow-500 text-secondary rounded-2xl overflow-hidden"
              whileHover={{ boxShadow: "0 25px 50px rgba(245, 158, 11, 0.4)" }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="p-8 md:p-12 text-center">
                <motion.h2
                  className="text-3xl font-bold mb-4"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Spaces are limited — secure your child's spot today!
                </motion.h2>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a
                    href="https://wa.me/6281234567890?text=Hi! I would like to register my child for Summer Camp 2026."
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="bg-secondary text-white hover:bg-secondary/90 font-bold px-8 py-4 text-lg rounded-full shadow-lg w-full sm:w-auto">
                      <MessageCircle size={20} className="mr-2" />
                      Contact via WhatsApp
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
