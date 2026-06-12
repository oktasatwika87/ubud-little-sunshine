import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { siteData } from "@/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { Flower, Heart, Sun, Users, Leaf, Globe, ShieldCheck, Handshake } from "lucide-react";
import gardenImage from "@assets/generated_images/preschool_garden_with_natural_playground.png";

// Backgrounds
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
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

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  }
};

export default function About() {
  const valueIcons = [Users, Heart, Sun, Users, Heart, Leaf, Globe];

  return (
    <Layout>
      <Section
        backgroundImage={natureTexture}
        overlayOpacity={0.85}
        className="pt-32 pb-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center relative z-10"
          id="philosophy"
        >
          <h1 className="text-4xl md:text-6xl mb-8 text-secondary font-bold">{siteData.about.philosophy.title}</h1>
          <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground font-medium">
            {siteData.about.philosophy.body}
          </p>
        </motion.div>
      </Section>

      <Section className="py-0">
        <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full h-80 rounded-3xl overflow-hidden shadow-xl mb-16 relative"
      >
           <img src={gardenImage} alt="Our School Garden" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-black/20" />
           <div className="absolute inset-0 flex items-center justify-center">
             <h2 className="text-4xl md:text-5xl text-white font-display font-bold drop-shadow-lg">Nurturing Growth</h2>
           </div>
      </motion.div>
      </Section>

      <Section
        backgroundImage={geoShapes}
        overlayOpacity={0.9}
        id="mission-vision"
      >
        <div className="grid md:grid-cols-2 gap-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col h-full"
          >
            <h2 className="text-3xl mb-6 text-secondary font-bold">{siteData.about.mission.title}</h2>
            <Card className="bg-primary/20 border-none backdrop-blur-sm flex-grow">
              <CardContent className="p-8 text-lg font-medium leading-relaxed text-secondary/90 h-full flex items-center">
                {siteData.about.mission.body}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col h-full"
          >
            <h2 className="text-3xl mb-6 text-secondary font-bold">{siteData.about.vision.title}</h2>
            <Card className="bg-secondary/10 border-none backdrop-blur-sm flex-grow">
              <CardContent className="p-8 text-lg font-medium leading-relaxed text-secondary/90 h-full flex items-center">
                {siteData.about.vision.body}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Section>

      <Section
        backgroundImage={leafPattern}
        overlayOpacity={0.9}
        id="values"
      >
        <h2 className="text-3xl md:text-4xl text-center mb-12 text-secondary font-bold relative z-10">{siteData.about.values.title}</h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10"
        >
          {siteData.about.values.items.map((item, index) => {
            const Icon = valueIcons[index % valueIcons.length];
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="border-none shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 bg-white/90 backdrop-blur-sm h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center mb-2">
                      <Icon size={24} />
                    </div>
                    <CardTitle className="text-xl text-secondary">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.body}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Section>

      <Section
        backgroundImage={natureTexture}
        overlayOpacity={0.9}
        id="history"
      >
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl text-center mb-12 text-secondary font-bold">
            {siteData.about.history.title}
          </h2>
          {siteData.about.history.body ? (
            <p className="text-lg text-muted-foreground leading-relaxed text-center">
              {siteData.about.history.body}
            </p>
          ) : (
            <p className="text-lg text-muted-foreground leading-relaxed text-center italic">
              Coming soon...
            </p>
          )}
        </div>
      </Section>

      <Section>
        <div className="bg-secondary rounded-[2.5rem] p-8 md:p-16 text-white text-center shadow-2xl relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          
          <h2 className="text-3xl mb-12 text-primary font-bold relative z-10">{siteData.about.principles.title}</h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 relative z-10"
          >
            {siteData.about.principles.items.map((item, index) => (
              <motion.span
                key={index}
                variants={tagVariants}
                className="inline-block px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full text-lg font-bold border border-white/20 hover:bg-primary hover:text-secondary transition-colors cursor-default"
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </Section>

      <Section 
        backgroundImage={geoShapes}
        overlayOpacity={0.9}
        className="py-20"
      >
        <div className="max-w-4xl mx-auto">
           <div className="text-center mb-12 relative z-10">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4">
               <Handshake size={16} />
               Collaboration
             </div>
             <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">{siteData.about.parentPartnership.title}</h2>
             <p className="text-muted-foreground font-medium">Working together for your child's growth.</p>
           </div>

           <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-6 relative z-10"
          >
             {siteData.about.parentPartnership.items.map((item, index) => (
               <motion.div key={index} variants={itemVariants}>
                 <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/90 backdrop-blur-sm h-full">
                   <CardContent className="p-6 flex flex-col h-full">
                     <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center mb-4 shrink-0">
                       {index === 0 ? <Users size={20} /> : index === 1 ? <Leaf size={20} /> : <Handshake size={20} />}
                     </div>
                     <h3 className="text-lg font-bold text-secondary mb-3">{item.title}</h3>
                     <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                       {item.body.split("**").map((part, i) =>
                         i % 2 === 1 ? <strong key={i} className="text-secondary/80">{part}</strong> : part
                       )}
                     </p>
                   </CardContent>
                 </Card>
               </motion.div>
             ))}
          </motion.div>
        </div>
      </Section>

      <Section 
        className="bg-secondary/5 py-20"
      >
        <div className="max-w-4xl mx-auto">
           <div className="text-center mb-12">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 text-secondary rounded-full text-sm font-bold mb-4">
               <ShieldCheck size={16} />
               Important Information
             </div>
             <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">School Guidelines & Policies</h2>
             <p className="text-muted-foreground">To ensure a safe and healthy environment for everyone.</p>
           </div>

           <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid gap-6"
          >
             {siteData.about.policies && siteData.about.policies.map((policy, index) => (
               <motion.div key={index} variants={itemVariants}>
                 <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white">
                   <CardContent className="p-6">
                     <h3 className="text-xl font-bold text-secondary mb-3">{policy.title}</h3>
                     <p className="text-muted-foreground leading-relaxed">
                       {policy.body.split("**").map((part, i) =>
                         i % 2 === 1 ? <strong key={i} className="text-secondary/80">{part}</strong> : part
                       )}
                     </p>
                   </CardContent>
                 </Card>
               </motion.div>
             ))}
          </motion.div>
        </div>
      </Section>
    </Layout>
  );
}
