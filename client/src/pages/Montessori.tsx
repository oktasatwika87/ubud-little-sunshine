import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { siteData } from "@/data";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import materialsImage from "@assets/generated_images/close_up_of_wooden_montessori_math_materials.png";
import washingImage from "@assets/generated_images/toddler_washing_hands_montessori_practical_life.png";

// Backgrounds
import natureTexture from "@assets/generated_images/soft_nature_texture_background.png";
import yellowWash from "@assets/generated_images/soft_yellow_watercolor_wash_background.png";
import gardenBokeh from "@assets/generated_images/blurred_sunny_garden_bokeh_background.png";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const itemVariantsRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export default function Montessori() {
  return (
    <Layout>
      <Section 
        backgroundImage={natureTexture}
        overlayOpacity={0.8}
        className="pt-32 pb-20"
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block p-4 rounded-full bg-primary/20 mb-6 shadow-sm">
             <Sparkles className="text-secondary" size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl mb-8 text-secondary font-bold">{siteData.montessori.intro.title}</h1>
          <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground font-medium">
            {siteData.montessori.intro.body}
          </p>
        </div>
      </Section>

      <Section 
        backgroundImage={gardenBokeh}
        overlayOpacity={0.9}
      >
        <div className="grid md:grid-cols-2 gap-16 items-start relative z-10">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl mb-8 text-secondary font-bold border-l-4 border-primary pl-4">
                {siteData.montessori.principles.title}
              </h2>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="space-y-6"
              >
                {siteData.montessori.principles.items.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="group flex gap-4 p-4 rounded-2xl bg-white/50 backdrop-blur-sm hover:bg-white transition-colors"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-full bg-white flex items-center justify-center text-secondary border-2 border-secondary font-bold text-lg shadow-sm group-hover:bg-secondary group-hover:text-primary transition-colors">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-secondary">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.body}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
          
          <div className="space-y-8 sticky top-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden shadow-xl aspect-video border-4 border-white"
            >
              <img src={materialsImage} alt="Montessori Materials" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-secondary p-8 md:p-10 rounded-3xl text-white shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-3xl mb-8 font-bold text-primary">{siteData.montessori.why.title}</h2>
                <ul className="space-y-4">
                  {siteData.montessori.why.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <div className="mt-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                        <Check size={14} className="text-secondary font-bold" />
                      </div>
                      <span className="text-lg font-medium opacity-90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      <Section 
        backgroundImage={yellowWash}
        overlayOpacity={0.7}
        className="relative"
      >
         <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden shadow-xl aspect-[4/5] border-4 border-white md:order-2"
            >
              <img src={washingImage} alt="Child washing hands" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            
            <div className="md:order-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl md:text-4xl mb-8 text-secondary font-bold">{siteData.montessori.daily.title}</h2>
              </motion.div>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="grid gap-4"
              >
                 {siteData.montessori.daily.items.map((item, index) => (
                   <motion.div key={index} variants={itemVariantsRight}>
                     <Card className="border-none shadow-sm hover:shadow-md transition-all bg-white/90 backdrop-blur-sm group">
                       <CardContent className="p-5 flex items-center gap-4">
                         <div className="w-2 h-2 rounded-full bg-secondary shrink-0 group-hover:scale-150 transition-transform" />
                         <span className="font-medium text-lg text-foreground/80">{item}</span>
                       </CardContent>
                     </Card>
                   </motion.div>
                 ))}
              </motion.div>
            </div>
         </div>
      </Section>
    </Layout>
  );
}
