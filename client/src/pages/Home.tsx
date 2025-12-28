import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteData } from "@/data";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Heart, Star, Sun, Quote } from "lucide-react";
import heroImage from "@assets/generated_images/abstract_warm_golden_bokeh_background_with_happy_sunlight_feel.png";
import circleTimeImage from "@assets/generated_images/group_of_diverse_children_sitting_in_circle.png";
import gardenImage from "@assets/generated_images/preschool_garden_with_natural_playground.png";

// Backgrounds
import yellowWash from "@assets/generated_images/soft_yellow_watercolor_wash_background.png";
import leafPattern from "@assets/generated_images/subtle_green_leaf_pattern_background.png";
import geoShapes from "@assets/generated_images/soft_geometric_shapes_in_brand_colors.png";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Layout headerVariant="light">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-transparent z-10" />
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
        <div className="relative z-20 max-w-5xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/20 shadow-2xl"
          >
            <h1 className="font-display font-bold text-5xl md:text-7xl mb-6 text-white drop-shadow-md leading-tight">
              Grow with <span className="text-[#f8cb22] drop-shadow-sm">Sunshine</span>
            </h1>
            <p className="text-lg md:text-2xl mb-8 font-medium text-white/95 max-w-2xl mx-auto drop-shadow-sm">
              A thoughtfully prepared Montessori environment where children explore, grow, and shine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/programs">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 rounded-full h-14 font-bold shadow-lg transform transition hover:scale-105">
                  Explore Programs
                </Button>
              </Link>
              <a href="https://form.jotform.com/info203_info_Info/schooltourappointment" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="bg-white text-secondary border-white hover:bg-white/90 text-lg px-8 rounded-full h-14 font-bold">
                  Book a Tour
                </Button>
              </a>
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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-primary-foreground rounded-full text-sm font-bold mb-6">
              <Sun size={16} className="text-primary-foreground" />
              Welcome to ULS
            </div>
            <h2 className="text-4xl md:text-5xl mb-8 text-secondary leading-tight">
              {siteData.home.welcome.title}
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed relative">
              <Quote className="absolute -top-4 -left-6 text-primary/20 transform -scale-x-100" size={64} />
              <p className="relative z-10">{siteData.home.welcome.body}</p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <Link href="/about">
                <div className="flex items-center gap-3 p-3 bg-secondary/5 rounded-xl border border-secondary/10 cursor-pointer hover:bg-secondary/10 transition-colors hover:shadow-sm">
                   <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center shrink-0">
                      <Heart size={20} />
                   </div>
                   <span className="font-bold text-secondary">Loving Care</span>
                </div>
              </Link>
              <Link href="/montessori">
                <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-xl border border-primary/10 cursor-pointer hover:bg-primary/20 transition-colors hover:shadow-sm">
                   <div className="w-10 h-10 rounded-full bg-primary text-secondary flex items-center justify-center shrink-0">
                      <Sparkles size={20} />
                   </div>
                   <span className="font-bold text-secondary">Discovery</span>
                </div>
              </Link>
            </div>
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
              <div className="absolute bottom-6 left-6 text-white font-display font-bold text-xl">
                Learning Together
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Image Strip */}
      <div className="w-full h-64 md:h-80 overflow-hidden relative">
        <div className="absolute inset-0 bg-secondary/20 z-10" />
        <img src={gardenImage} alt="Garden" className="w-full h-full object-cover" />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
           <div className="bg-white/90 backdrop-blur px-8 py-4 rounded-full shadow-lg">
             <h3 className="text-2xl font-display font-bold text-secondary">Nature-Based Learning</h3>
           </div>
        </div>
      </div>

      {/* What You'll Find Section */}
      <Section 
        backgroundImage={yellowWash}
        overlayOpacity={0.8}
      >
        <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
           <h2 className="text-3xl md:text-4xl mb-4 text-secondary">{siteData.home.whatYouFind.title}</h2>
           <p className="text-muted-foreground text-lg">Everything you need to know about our community.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10"
        >
          {siteData.home.whatYouFind.items.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link href={item.href}>
                <Card className="h-full border-2 border-transparent hover:border-primary/30 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 bg-white/90 backdrop-blur-sm group overflow-hidden cursor-pointer">
                  <CardContent className="p-6 flex items-start gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-primary/20 group-hover:bg-primary flex items-center justify-center text-secondary shrink-0 mt-0.5 transition-colors">
                      <ArrowRight size={20} />
                    </div>
                    <p className="font-bold text-lg text-secondary/80 group-hover:text-secondary">{item.label}</p>
                  </CardContent>
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary/10 rounded-full translate-x-8 translate-y-8 group-hover:scale-150 transition-transform duration-500" />
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </Layout>
  );
}
