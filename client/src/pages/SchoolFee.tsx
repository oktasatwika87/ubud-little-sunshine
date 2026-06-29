import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { DollarSign, AlertCircle, Check, ChevronDown, ChevronUp, Clock } from "lucide-react";
import schoolFeeData from "@/content/school-fee.json";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

const bounceIn = {
  hidden: { opacity: 0, scale: 0.3 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 20 } }
};

const slideInFromLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const slideInFromRight = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

const rotateIn = {
  hidden: { opacity: 0, rotate: -10, scale: 0.9 },
  visible: { opacity: 1, rotate: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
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

// Animated Card with hover effects
function AnimatedCard({ children, className, delay = 0 }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay }}
      whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
    >
      {children}
    </motion.div>
  );
}

// Floating animation for badges
const floatingAnimation = {
  y: [0, -8, 0],
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
};

// Pulse animation for icons
const pulseAnimation = {
  scale: [1, 1.1, 1],
  transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
};

// Glow animation
const glowAnimation = {
  boxShadow: [
    "0 0 20px rgba(45, 110, 110, 0.3)",
    "0 0 40px rgba(45, 110, 110, 0.5)",
    "0 0 20px rgba(45, 110, 110, 0.3)"
  ],
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
};

export default function SchoolFee() {
  const [openTerms, setOpenTerms] = useState<number | null>(null);

  const data = schoolFeeData;

  const oneTimeFees = [
    {
      title: "Enrollment Fee",
      amount: data.enrollmentFee.amount,
      description: data.enrollmentFee.description
    },
    {
      title: "Capital Levy",
      amount: data.capitalLevy.amount,
      description: data.capitalLevy.description
    }
  ];

  const terms = [
    {
      title: "1. Enrollment Fee",
      content: `IDR ${data.enrollmentFee.amount} one-time non-refundable to secure placement. Enrollment confirmed only after fee received. 50% discount for second child and subsequent child.`
    },
    {
      title: "2. Capital Levy",
      content: `IDR ${data.capitalLevy.amount} per academic year, non-refundable. Supports school development, facilities, Montessori materials. Applies to long-term students only.`
    },
    {
      title: "3. Tuition Fee",
      content: "Based on program and enrollment type. Long-term: monthly or yearly payment options. Short-term: minimum 1 month, maximum 3 months, no Enrollment Fee or Capital Levy required. Non-refundable once billing period has started."
    },
    {
      title: "4. Payment Policy",
      content: "All fees must be paid before the child starts or before each billing period. Payment via bank transfer to official school account. Proof of payment must be sent to administration."
    },
    {
      title: "5. Late Payment Policy",
      content: "3% late payment fee if not received after the 3rd day of billing period."
    },
    {
      title: "6. Sibling Discount",
      content: "5% discount on tuition for second child and subsequent child. Does not apply to Enrollment Fee or Capital Levy."
    },
    {
      title: "7. Short-Term Enrollment Policy",
      content: "Minimum 1 month, maximum 3 months. No Enrollment Fee or Capital Levy required. Fees paid monthly in advance. Non-refundable once program period has started."
    },
    {
      title: "8. Long-Term Holiday Leave Policy",
      content: "Tuition normally charged to secure placement. If child is away for a full month or more: 70% of regular tuition charged during absence. Parents must inform school in writing at least 1 month before planned absence. Applies to long-term students only."
    },
    {
      title: "9. Absence Policy",
      content: "Fees unchanged for sickness, public holidays, school holidays, family travel, or personal reasons. No refunds or make-up classes for absences."
    },
    {
      title: "10. Withdrawal Policy",
      content: "Written notice required before withdrawal. Monthly plan: minimum 1 month written notice. Less than 1 month notice: next month's fee still charged. Enrollment Fee and Capital Levy are strictly non-refundable."
    },
    {
      title: "11. Force Majeure",
      content: "In natural disasters or emergencies, school may provide alternative arrangements. All fees remain non-refundable."
    },
    {
      title: "12. Agreement",
      content: `By enrolling, parents agree to all school fee policies for academic year ${data.academicYear}.`
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <Section className="pt-32 pb-16 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <AnimatedSection variants={bounceIn} className="mb-6">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold"
              animate={floatingAnimation}
            >
              <motion.span animate={pulseAnimation}>
                <DollarSign size={16} />
              </motion.span>
              Academic Year {data.academicYear}
            </motion.div>
          </AnimatedSection>

          <AnimatedSection variants={fadeInUp} delay={0.1}>
            <motion.h1
              className="text-4xl md:text-5xl font-bold text-secondary mb-4"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              School Fee
            </motion.h1>
          </AnimatedSection>

          <AnimatedSection variants={fadeInUp} delay={0.2}>
            <motion.p
              className="text-lg text-muted-foreground"
              animate={pulseAnimation}
            >
              {data.currency}
            </motion.p>
          </AnimatedSection>
        </div>
      </Section>

      {/* Section 1: One-Time & Annual Fees */}
      <Section className="py-16">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection variants={fadeInLeft} className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary">
              One-Time & Annual Fees
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6">
            {oneTimeFees.map((fee, index) => (
              <AnimatedSection
                key={fee.title}
                variants={index === 0 ? slideInFromLeft : slideInFromRight}
                delay={index * 0.15}
              >
                <motion.div
                  className="border-2 border-primary/20 bg-gradient-to-br from-white to-primary/5 overflow-hidden rounded-xl"
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 25px 50px rgba(45, 110, 110, 0.25)",
                    borderColor: "rgba(45, 110, 110, 0.5)"
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <motion.div
                    className="h-1.5 bg-gradient-to-r from-primary via-yellow-400 to-primary"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    style={{ backgroundSize: "200% 100%" }}
                  />
                  <CardHeader>
                    <CardTitle className="text-xl text-secondary">{fee.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <motion.div
                      className="text-3xl font-bold text-primary"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      IDR {fee.amount}
                    </motion.div>
                    <p className="text-muted-foreground text-sm">{fee.description}</p>
                  </CardContent>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Section>

      {/* Section 2: Long-Term Program Fee */}
      <Section className="py-16 bg-gradient-to-b from-transparent to-primary/5">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection variants={fadeInLeft} className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <motion.div
                className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center"
                whileHover={{ scale: 1.2, backgroundColor: "rgba(45, 110, 110, 0.3)" }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.span
                  animate={pulseAnimation}
                  className="text-primary"
                >
                  <Check size={20} />
                </motion.span>
              </motion.div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary">
                {data.longTerm.heading}
              </h2>
            </div>
            <p className="text-muted-foreground ml-13">
              {data.longTerm.subtitle}
            </p>
          </AnimatedSection>

          <AnimatedSection variants={scaleIn}>
            <motion.div
              className="overflow-hidden shadow-lg border-primary/20 rounded-xl"
              whileHover={{ boxShadow: "0 20px 40px rgba(45, 110, 110, 0.2)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="h-1.5 bg-gradient-to-r from-primary via-yellow-400 to-primary"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% 100%" }}
              />
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-primary/10">
                        <th className="text-left p-4 font-bold text-secondary">Program</th>
                        <th className="text-left p-4 font-bold text-secondary">Schedule</th>
                        <th className="text-right p-4 font-bold text-secondary">Monthly Fee</th>
                        <th className="text-right p-4 font-bold text-secondary">Yearly Fee</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.longTerm.programs.map((fee, index) => (
                        <motion.tr
                          key={fee.name}
                          className={index % 2 === 0 ? "bg-white" : "bg-primary/5"}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1, duration: 0.4 }}
                          whileHover={{ backgroundColor: "rgba(45, 110, 110, 0.1)", x: 5 }}
                        >
                          <td className="p-4 font-medium text-secondary">{fee.name}</td>
                          <td className="p-4 text-muted-foreground text-sm">{fee.schedule} {fee.time}</td>
                          <td className="p-4 text-right font-bold text-primary">IDR {fee.monthlyFee}</td>
                          <td className="p-4 text-right font-bold text-secondary">IDR {fee.yearlyFee}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </motion.div>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              {data.longTerm.yearlyNote}
            </p>
          </AnimatedSection>
        </div>
      </Section>

      {/* Section 3: Short-Term Program Fee */}
      <Section className="py-16 bg-gradient-to-b from-secondary/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection variants={fadeInRight} className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <motion.div
                className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center"
                whileHover={{ scale: 1.2, backgroundColor: "rgba(45, 110, 110, 0.2)" }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.span
                  animate={pulseAnimation}
                  transition={{ delay: 0.5 }}
                  className="text-secondary"
                >
                  <Clock size={20} />
                </motion.span>
              </motion.div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary">
                {data.shortTerm.heading}
              </h2>
            </div>
            <p className="text-muted-foreground ml-13 text-sm">
              {data.shortTerm.subtitle}
            </p>
          </AnimatedSection>

          <AnimatedSection variants={scaleIn}>
            <motion.div
              className="overflow-hidden shadow-lg border-secondary/20 rounded-xl"
              whileHover={{ boxShadow: "0 20px 40px rgba(45, 110, 110, 0.2)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="h-1.5 bg-gradient-to-r from-secondary via-emerald-500 to-secondary"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% 100%" }}
              />
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-secondary/10">
                        <th className="text-left p-4 font-bold text-secondary">Program</th>
                        <th className="text-left p-4 font-bold text-secondary">Schedule</th>
                        <th className="text-right p-4 font-bold text-secondary">Monthly Fee</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.shortTerm.programs.map((fee, index) => (
                        <motion.tr
                          key={fee.name}
                          className={index % 2 === 0 ? "bg-white" : "bg-secondary/5"}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1, duration: 0.4 }}
                          whileHover={{ backgroundColor: "rgba(45, 110, 110, 0.1)", x: -5 }}
                        >
                          <td className="p-4 font-medium text-secondary">{fee.name}</td>
                          <td className="p-4 text-muted-foreground text-sm">{fee.schedule} {fee.time}</td>
                          <td className="p-4 text-right font-bold text-secondary">IDR {fee.monthlyFee}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </motion.div>
          </AnimatedSection>
        </div>
      </Section>

      {/* Section 4: Sibling Discounts */}
      <Section className="py-16">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection variants={fadeInUp} className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary">
              Discounts for Siblings
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-4">
            <AnimatedSection variants={slideInFromLeft} delay={0}>
              <motion.div
                className="h-full bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200 rounded-xl overflow-hidden"
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(245, 158, 11, 0.25)",
                  borderColor: "rgba(245, 158, 11, 0.5)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <motion.div
                      className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0"
                      animate={glowAnimation}
                    >
                      <motion.span
                        className="text-amber-600 font-bold"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        50%
                      </motion.span>
                    </motion.div>
                    <div>
                      <h3 className="font-bold text-secondary mb-1">Enrollment Fee</h3>
                      <p className="text-sm text-muted-foreground">{data.siblingDiscount.enrollmentDiscount}</p>
                    </div>
                  </div>
                </CardContent>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection variants={slideInFromRight} delay={0.1}>
              <motion.div
                className="h-full bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200 rounded-xl overflow-hidden"
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(245, 158, 11, 0.25)",
                  borderColor: "rgba(245, 158, 11, 0.5)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <motion.div
                      className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0"
                      animate={glowAnimation}
                    >
                      <motion.span
                        className="text-amber-600 font-bold"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        5%
                      </motion.span>
                    </motion.div>
                    <div>
                      <h3 className="font-bold text-secondary mb-1">Tuition Fee</h3>
                      <p className="text-sm text-muted-foreground">{data.siblingDiscount.tuitionDiscount}</p>
                    </div>
                  </div>
                </CardContent>
              </motion.div>
            </AnimatedSection>
          </div>

          <AnimatedSection variants={fadeInUp} delay={0.2}>
            <motion.div
              className="mt-4 bg-secondary/5 border-secondary/20 rounded-xl"
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <CardContent className="p-4">
                <p className="text-sm text-secondary font-medium">
                  {data.siblingDiscount.capitalLevyNote}
                </p>
              </CardContent>
            </motion.div>
          </AnimatedSection>
        </div>
      </Section>

      {/* Section 5: Important Notes */}
      <Section className="py-16 bg-gradient-to-b from-transparent to-amber-50/50">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection variants={fadeInRight} className="mb-10">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center"
                whileHover={{ scale: 1.2, rotate: 15 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.span
                  animate={pulseAnimation}
                  className="text-amber-600"
                >
                  <AlertCircle size={20} />
                </motion.span>
              </motion.div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary">
                Important Notes
              </h2>
            </div>
          </AnimatedSection>

          <AnimatedSection variants={scaleIn}>
            <motion.div
              className="bg-gradient-to-br from-amber-100 to-yellow-100 border-amber-300 shadow-lg rounded-xl overflow-hidden"
              whileHover={{ boxShadow: "0 25px 50px rgba(245, 158, 11, 0.3)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="h-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% 100%" }}
              />
              <CardContent className="p-6 space-y-3">
                {data.importantNotes.map((note, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <motion.span
                      animate={pulseAnimation}
                      className="text-amber-700 shrink-0 mt-0.5"
                    >
                      <Check size={20} />
                    </motion.span>
                    <p className="text-amber-900">{note}</p>
                  </motion.div>
                ))}
              </CardContent>
            </motion.div>
          </AnimatedSection>
        </div>
      </Section>

      {/* Section 6: Terms & Conditions */}
      <Section className="py-16">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection variants={fadeInUp} className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary">
              Terms & Conditions
            </h2>
          </AnimatedSection>

          <motion.div
            className="space-y-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {terms.map((term, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                layout
              >
                <motion.div
                  className="overflow-hidden rounded-xl border border-primary/10 bg-white"
                  whileHover={{ borderColor: "rgba(45, 110, 110, 0.3)" }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.button
                    onClick={() => setOpenTerms(openTerms === index ? null : index)}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-primary/5 transition-colors"
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.span
                      className="font-bold text-secondary"
                      animate={openTerms === index ? { color: "#2D6E6E" } : { color: "#374151" }}
                      transition={{ duration: 0.2 }}
                    >
                      {term.title}
                    </motion.span>
                    <motion.div
                      animate={{
                        rotate: openTerms === index ? 180 : 0,
                        scale: openTerms === index ? 1.2 : 1
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      {openTerms === index ? (
                        <ChevronUp size={20} className="text-muted-foreground shrink-0" />
                      ) : (
                        <ChevronDown size={20} className="text-muted-foreground shrink-0" />
                      )}
                    </motion.div>
                  </motion.button>
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: openTerms === index ? "auto" : 0,
                      opacity: openTerms === index ? 1 : 0
                    }}
                    transition={{
                      height: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.2 }
                    }}
                    overflow="hidden"
                  >
                    <motion.div
                      className="px-4 pb-4"
                      initial={{ y: -10 }}
                      animate={{ y: openTerms === index ? 0 : -10 }}
                      transition={{ duration: 0.2, delay: 0.1 }}
                    >
                      <p className="text-muted-foreground leading-relaxed">{term.content}</p>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>
    </Layout>
  );
}
