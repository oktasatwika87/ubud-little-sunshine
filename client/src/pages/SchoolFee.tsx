import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { motion } from "framer-motion";
import { DollarSign, AlertCircle, Check, Info, ChevronDown, ChevronUp, Clock } from "lucide-react";
import { useState } from "react";

export default function SchoolFee() {
  const [openTerms, setOpenTerms] = useState<number | null>(null);

  const oneTimeFees = [
    {
      title: "Enrollment Fee",
      amount: "3,000,000",
      description: "One-time payment, non-refundable",
      note: "50% discount for second child and subsequent child"
    },
    {
      title: "Capital Levy",
      amount: "6,500,000",
      description: "Paid once per academic year, non-refundable",
      note: "Applies to long-term students only. No sibling discount."
    }
  ];

  const longTermFees = [
    { program: "Nursery", schedule: "Half Day, 08:30 – 12:00", monthly: "5,500,000", yearly: "62,700,000" },
    { program: "Toddler", schedule: "Full Day, 08:30 – 15:00", monthly: "7,700,000", yearly: "87,780,000" },
    { program: "Casa dei Bambini", schedule: "Full Day, 08:30 – 15:00", monthly: "7,700,000", yearly: "87,780,000" }
  ];

  const shortTermFees = [
    { program: "Nursery", schedule: "Half Day, 08:30 – 12:00", monthly: "7,000,000" },
    { program: "Toddler", schedule: "Full Day, 08:30 – 15:00", monthly: "9,000,000" },
    { program: "Casa dei Bambini", schedule: "Full Day, 08:30 – 15:00", monthly: "9,000,000" }
  ];

  const terms = [
    {
      title: "1. Enrollment Fee",
      content: "IDR 3,000,000 one-time non-refundable to secure placement. Enrollment confirmed only after fee received. 50% discount for second child and subsequent child."
    },
    {
      title: "2. Capital Levy",
      content: "IDR 6,500,000 per academic year, non-refundable. Supports school development, facilities, Montessori materials. Applies to long-term students only."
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
      content: "By enrolling, parents agree to all school fee policies for academic year 2026/2027."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <Section className="pt-32 pb-16 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <ScrollAnimation animation="fade">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4">
              <DollarSign size={16} />
              Academic Year 2026/2027
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
              School Fee
            </h1>
            <p className="text-lg text-muted-foreground">
              All amounts are listed in Indonesian Rupiah (IDR)
            </p>
          </ScrollAnimation>
        </div>
      </Section>

      {/* Section 1: One-Time & Annual Fees */}
      <Section className="py-16">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade" className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-2">
              One-Time & Annual Fees
            </h2>
          </ScrollAnimation>

          <div className="grid md:grid-cols-2 gap-6">
            {oneTimeFees.map((fee, index) => (
              <ScrollAnimation key={fee.title} animation="fade" delay={index * 0.1}>
                <Card className="border-2 border-primary/20 bg-gradient-to-br from-white to-primary/5 overflow-hidden">
                  <div className="h-1.5 bg-gradient-to-r from-primary via-yellow-400 to-primary" />
                  <CardHeader>
                    <CardTitle className="text-xl text-secondary">{fee.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-3xl font-bold text-primary">
                      IDR {fee.amount}
                    </div>
                    <p className="text-muted-foreground text-sm">{fee.description}</p>
                    <div className="flex items-start gap-2 bg-amber-50 p-3 rounded-lg">
                      <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-sm text-amber-700">{fee.note}</p>
                    </div>
                  </CardContent>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </Section>

      {/* Section 2: Long-Term Program Fee */}
      <Section className="py-16 bg-gradient-to-b from-transparent to-primary/5">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade" className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Check size={20} className="text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary">
                Long-Term Program Fee
              </h2>
            </div>
            <p className="text-muted-foreground ml-13">
              For families joining for more than 3 months or for the full academic year.
            </p>
          </ScrollAnimation>

          <ScrollAnimation animation="fade">
            <Card className="overflow-hidden shadow-lg border-primary/20">
              <div className="h-1.5 bg-gradient-to-r from-primary via-yellow-400 to-primary" />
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
                      {longTermFees.map((fee, index) => (
                        <tr key={fee.program} className={index % 2 === 0 ? "bg-white" : "bg-primary/5"}>
                          <td className="p-4 font-medium text-secondary">{fee.program}</td>
                          <td className="p-4 text-muted-foreground text-sm">{fee.schedule}</td>
                          <td className="p-4 text-right font-bold text-primary">IDR {fee.monthly}</td>
                          <td className="p-4 text-right font-bold text-secondary">IDR {fee.yearly}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Yearly fee is calculated as 12 months of tuition with a 5% yearly payment discount.
            </p>
          </ScrollAnimation>
        </div>
      </Section>

      {/* Section 3: Short-Term Program Fee */}
      <Section className="py-16 bg-gradient-to-b from-secondary/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade" className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                <Clock size={20} className="text-secondary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary">
                Short-Term Program Fee
              </h2>
            </div>
            <p className="text-muted-foreground ml-13 text-sm">
              For families joining for a minimum of 1 month and maximum of 3 months. Short-term students are not required to pay the Enrollment Fee or Capital Levy.
            </p>
          </ScrollAnimation>

          <ScrollAnimation animation="fade">
            <Card className="overflow-hidden shadow-lg border-secondary/20">
              <div className="h-1.5 bg-gradient-to-r from-secondary via-emerald-500 to-secondary" />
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
                      {shortTermFees.map((fee, index) => (
                        <tr key={fee.program} className={index % 2 === 0 ? "bg-white" : "bg-secondary/5"}>
                          <td className="p-4 font-medium text-secondary">{fee.program}</td>
                          <td className="p-4 text-muted-foreground text-sm">{fee.schedule}</td>
                          <td className="p-4 text-right font-bold text-secondary">IDR {fee.monthly}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </ScrollAnimation>
        </div>
      </Section>

      {/* Section 4: Sibling Discounts */}
      <Section className="py-16">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade" className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary">
              Discounts for Siblings
            </h2>
          </ScrollAnimation>

          <div className="grid md:grid-cols-2 gap-4">
            <ScrollAnimation animation="fade" delay={0}>
              <Card className="h-full bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                      <span className="text-amber-600 font-bold">50%</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary mb-1">Enrollment Fee</h3>
                      <p className="text-sm text-muted-foreground">Discount for second child and subsequent child</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollAnimation>

            <ScrollAnimation animation="fade" delay={0.1}>
              <Card className="h-full bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                      <span className="text-amber-600 font-bold">5%</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary mb-1">Tuition Fee</h3>
                      <p className="text-sm text-muted-foreground">Sibling discount for second child and subsequent child</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollAnimation>
          </div>

          <ScrollAnimation animation="fade" delay={0.2}>
            <Card className="mt-4 bg-secondary/5 border-secondary/20">
              <CardContent className="p-4">
                <p className="text-sm text-secondary font-medium">
                  Sibling discounts do not apply to the Capital Levy.
                </p>
              </CardContent>
            </Card>
          </ScrollAnimation>
        </div>
      </Section>

      {/* Section 5: Important Notes */}
      <Section className="py-16 bg-gradient-to-b from-transparent to-amber-50/50">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade" className="mb-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <AlertCircle size={20} className="text-amber-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary">
                Important Notes
              </h2>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fade">
            <Card className="bg-gradient-to-br from-amber-100 to-yellow-100 border-amber-300 shadow-lg">
              <CardContent className="p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <Check size={20} className="text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-amber-900">Long-term enrollment requires the Enrollment Fee and Capital Levy</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check size={20} className="text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-amber-900">Short-term enrollment does NOT require the Enrollment Fee or Capital Levy</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check size={20} className="text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-amber-900">Yearly fees reflect 12 months of tuition with a 5% yearly payment discount</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check size={20} className="text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-amber-900">Sibling tuition discount is 5% for the second child and subsequent child</p>
                </div>
              </CardContent>
            </Card>
          </ScrollAnimation>
        </div>
      </Section>

      {/* Section 6: Terms & Conditions */}
      <Section className="py-16">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade" className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary">
              Terms & Conditions
            </h2>
          </ScrollAnimation>

          <div className="space-y-3">
            {terms.map((term, index) => (
              <ScrollAnimation key={index} animation="fade" delay={index * 0.05}>
                <Card className="overflow-hidden">
                  <button
                    onClick={() => setOpenTerms(openTerms === index ? null : index)}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-primary/5 transition-colors"
                  >
                    <span className="font-bold text-secondary">{term.title}</span>
                    {openTerms === index ? (
                      <ChevronUp size={20} className="text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronDown size={20} className="text-muted-foreground shrink-0" />
                    )}
                  </button>
                  {openTerms === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-4"
                    >
                      <p className="text-muted-foreground leading-relaxed">{term.content}</p>
                    </motion.div>
                  )}
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </Section>
    </Layout>
  );
}
