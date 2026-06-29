import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteData } from "@/data";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Heart, Star, Sun, Quote, TreePine } from "lucide-react";
import heroImage from "@assets/generated_images/abstract_warm_golden_bokeh_background_with_happy_sunlight_feel.png";
import circleTimeImage from "/images/home/welcome-image.jpg";
import gardenImage from "@assets/generated_images/preschool_garden_with_natural_playground.png";

// Backgrounds
import yellowWash from "@assets/generated_images/soft_yellow_watercolor_wash_background.png";
import leafPattern from "@assets/generated_images/subtle_green_leaf_pattern_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Floating shape components for parallax effect
const FloatingShape = ({ type, className }: { type: string; className: string }) => {
  const shapes: Record<string, JSX.Element> = {
    star: <Star className={className} size={20} fill="currentColor" />,
    sun: <Sun className={className} size={24} />,
    leaf: <LeafIcon className={className} />,
    flower: <FlowerIcon className={className} />,
    dot: <div className={`${className} rounded-full`} />,
  };
  return shapes[type] || null;
};

const LeafIcon = ({ className }: { className: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8.16 20C12.54 20 16 14.69 16 14.69C16 14.69 19.5 16 21 12C21 12 18.15 6.85 17 8Z" />
  </svg>
);

const FlowerIcon = ({ className }: { className: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="4" fill="#F5C400" />
    <circle cx="12" cy="5" r="3" fill="#4A7C23" />
    <circle cx="17.66" cy="8.5" r="3" fill="#F5C400" />
    <circle cx="17.66" cy="15.5" r="3" fill="#4A7C23" />
    <circle cx="12" cy="19" r="3" fill="#F5C400" />
    <circle cx="6.34" cy="15.5" r="3" fill="#4A7C23" />
    <circle cx="6.34" cy="8.5" r="3" fill="#F5C400" />
  </svg>
);

const floatingShapes = [
  { type: "star", x: "10%", y: "20%", size: "md", delay: 0 },
  { type: "sun", x: "85%", y: "15%", size: "lg", delay: 0.5 },
  { type: "leaf", x: "75%", y: "60%", size: "md", delay: 1 },
  { type: "flower", x: "15%", y: "70%", size: "lg", delay: 1.5 },
  { type: "dot", x: "90%", y: "40%", size: "sm", delay: 0.3 },
  { type: "star", x: "25%", y: "85%", size: "sm", delay: 0.8 },
  { type: "sun", x: "60%", y: "25%", size: "sm", delay: 1.2 },
  { type: "leaf", x: "40%", y: "10%", size: "lg", delay: 0.6 },
  { type: "dot", x: "5%", y: "50%", size: "md", delay: 1.8 },
  { type: "flower", x: "55%", y: "80%", size: "md", delay: 0.2 },
  { type: "star", x: "80%", y: "85%", size: "lg", delay: 1 },
  { type: "dot", x: "30%", y: "40%", size: "sm", delay: 0.4 },
];

export default function Home() {
  return (
    <Layout headerVariant="light">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 z-0 bg-gradient-bg animate-gradient" />

        {/* Floating Shapes with Parallax */}
        <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
          {floatingShapes.map((shape, index) => (
            <motion.div
              key={index}
              className={`absolute ${
                shape.size === "lg" ? "w-12 h-12" :
                shape.size === "md" ? "w-8 h-8" : "w-4 h-4"
              }`}
              style={{
                left: shape.x,
                top: shape.y,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: shape.type === "star" ? [0, 15, 0] : [0, -10, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: shape.delay,
                ease: "easeInOut",
              }}
            >
              <FloatingShape type={shape.type} className="text-primary/30" />
            </motion.div>
          ))}
        </div>

        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-20">
          <div className="absolute inset-0 bg-gradient-to-b from-[#2D5016]/60 via-[#4A7C23]/30 to-[#2D5016]/70 z-10" />
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            src={heroImage}
            alt="Sunny Montessori Classroom"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-30 max-w-5xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, type: "spring", stiffness: 80, damping: 15 }}
            className="relative group z-10"
          >
            {/* Gradient Border Effect with Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#F5C400] via-[#4A7C23] to-[#2D5016] rounded-[2rem] opacity-80 group-hover:opacity-100 transition-opacity blur-sm animate-glow-pulse pointer-events-none" />
            <div className="absolute -inset-1 bg-gradient-to-r from-[#F5C400] via-[#4A7C23] to-[#2D5016] rounded-[2rem] pointer-events-none" />

            {/* Card with Inner Glow & Subtle Gradient Background */}
            <div className="relative bg-gradient-to-br from-white/95 via-white/90 to-[#F5C400]/10 rounded-[2rem] p-8 md:p-12 shadow-2xl backdrop-blur-md">
              {/* Inner Glow Effect */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-[#F5C400]/20 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 rounded-[2rem] shadow-inner-glow pointer-events-none" />

              {/* Badge/Tagline */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#F5C400]/20 text-[#2D5016] rounded-full text-sm font-bold mb-6 border border-[#F5C400]/30"
              >
                <Star size={14} className="text-[#F5C400]" fill="currentColor" />
                Discover Joyful Learning
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8, type: "spring", stiffness: 100 }}
                className="font-display font-bold text-5xl md:text-7xl mb-6 text-[#2D5016] leading-tight"
              >
                Grow with <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="relative inline-block"
                >
                  <span className="text-[#F5C400] drop-shadow-lg relative z-10 animate-text-glow">Sunshine</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                    className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-transparent via-[#F5C400]/50 to-transparent origin-left"
                  />
                  {/* Sparkle particles around Sunshine */}
                  <motion.span
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                    transition={{ delay: 1, duration: 0.5, times: [0, 0.5, 1] }}
                    className="absolute -top-2 -left-2 w-2 h-2 bg-[#F5C400] rounded-full"
                  />
                  <motion.span
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                    transition={{ delay: 1.2, duration: 0.5, times: [0, 0.5, 1] }}
                    className="absolute -top-1 right-0 w-1.5 h-1.5 bg-[#F5C400] rounded-full"
                  />
                  <motion.span
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                    transition={{ delay: 1.4, duration: 0.5, times: [0, 0.5, 1] }}
                    className="absolute -bottom-1 -right-2 w-2 h-2 bg-[#F5C400] rounded-full"
                  />
                </motion.span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-lg md:text-2xl mb-8 font-medium text-[#2D5016]/80 max-w-2xl mx-auto"
              >
                A thoughtfully prepared Montessori environment where children explore, grow, and shine.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link href="/programs">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(45, 80, 22, 0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-[#2D5016] hover:bg-[#2D5016]/90 text-white text-lg px-8 rounded-full h-14 font-bold shadow-lg border-2 border-[#4A7C23] flex items-center justify-center gap-2"
                  >
                    Explore Programs
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight size={18} />
                    </motion.span>
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Wave */}
        <div className="absolute bottom-0 left-0 right-0 z-30 translate-y-1">
          <svg viewBox="0 0 1440 120" className="w-full h-auto fill-background">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* Welcome Section */}
      <Section
        className="relative overflow-hidden py-24"
        backgroundImage={geoShapes}
        overlayOpacity={0.8}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-primary-foreground rounded-full text-sm font-bold mb-6"
            >
              <Sun size={16} className="text-primary-foreground" />
              Welcome to ULS
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl md:text-5xl mb-8 text-secondary leading-tight"
            >
              {siteData.home.welcome.title}
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-6 text-lg text-muted-foreground leading-relaxed relative"
            >
              <Quote className="absolute -top-4 -left-6 text-primary/20 transform -scale-x-100" size={64} />
              <p className="relative z-10">{siteData.home.welcome.body}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 grid grid-cols-2 gap-4"
            >
              <Link href="/about">
                <div className="flex items-center gap-3 p-3 bg-secondary/5 rounded-xl border border-secondary/10 cursor-pointer hover:bg-secondary/10 transition-colors hover:shadow-sm hover:-translate-y-1">
                   <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center shrink-0">
                      <Heart size={20} />
                   </div>
                   <span className="font-bold text-secondary">Loving Care</span>
                </div>
              </Link>
              <Link href="/montessori">
                <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-xl border border-primary/10 cursor-pointer hover:bg-primary/20 transition-colors hover:shadow-sm hover:-translate-y-1">
                   <div className="w-10 h-10 rounded-full bg-primary text-secondary flex items-center justify-center shrink-0">
                      <Sparkles size={20} />
                   </div>
                   <span className="font-bold text-secondary">Discovery</span>
                </div>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
             whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="relative"
          >
            <div className="absolute -inset-4 bg-primary/20 rounded-[2rem] transform -rotate-2" />
            <div className="absolute -inset-4 bg-secondary/10 rounded-[2rem] transform rotate-2" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3] group">
              <img
                src={circleTimeImage}
                alt="Children in circle time"
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-6 left-6 text-white font-display font-bold text-xl"
              >
                Learning Together
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Image Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full h-64 md:h-80 overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-secondary/20 z-10" />
        <img src={gardenImage} alt="Garden" className="w-full h-full object-cover" />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.3, duration: 0.5 }}
             className="bg-white/90 backdrop-blur px-8 py-4 rounded-full shadow-lg"
           >
             <h3 className="text-2xl font-display font-bold text-secondary flex items-center gap-2">
               <TreePine size={24} className="text-secondary" />
               Nature-Based Learning
             </h3>
           </motion.div>
        </div>
      </motion.div>

      {/* What You'll Find Section */}
      <Section
        backgroundImage={yellowWash}
        overlayOpacity={0.8}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 relative z-10"
        >
           <h2 className="text-3xl md:text-4xl mb-4 text-secondary">{siteData.home.whatYouFind.title}</h2>
           <p className="text-muted-foreground text-lg">Everything you need to know about our community.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10"
        >
          {siteData.home.whatYouFind.items.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link href={item.href}>
                <Card className="h-full border-2 border-transparent hover:border-primary/30 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 bg-white/90 backdrop-blur-sm group overflow-hidden cursor-pointer">
                  <CardContent className="p-6 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-primary/20 group-hover:bg-primary flex items-center justify-center text-secondary shrink-0 transition-colors mb-3">
                      <ArrowRight size={20} />
                    </div>
                    <p className="font-bold text-lg text-secondary/80 group-hover:text-secondary mb-2">{item.label}</p>
                    <p className="text-sm text-muted-foreground group-hover:text-secondary/70 transition-colors">{item.description}</p>
                  </CardContent>
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary/10 rounded-full translate-x-8 translate-y-8 group-hover:scale-150 transition-transform duration-500" />
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Section>
      <FloatingWhatsAppButton />
    </Layout>
  );
}
