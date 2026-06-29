import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Globe } from "lucide-react";
import { motion } from "framer-motion";

import simonePhoto from "@/../public/images/partnership/Simone - Our Year in Bali .png";
import simoneFounder from "@/../public/images/partnership/Simone, Our Year in Bali Founder.png";
import membershipProducts from "@/../public/images/partnership/Our Year in Bali Services.png";
import familyStories from "@/../public/images/partnership/Our Year in Bali Clients Photos.jpg";
import oyibLogo from "@/../public/images/partnership/Our Year in Bali Logo.png";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

export function Partnership() {
  return (
    <Layout headerVariant="dark">
      {/* Section 1 — Hero */}
      <section className="pt-32 pb-16 md:pb-24 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <motion.img
            src={oyibLogo}
            alt="Our Year in Bali Logo"
            className="h-20 md:h-24 mx-auto mb-6 object-contain"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          />
          <motion.h1
            className="font-display font-bold text-4xl md:text-5xl text-secondary mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Bali Relocation Support
          </motion.h1>
          <motion.p
            className="text-2xl md:text-3xl text-[#2D6E6E] italic font-display mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            with Our Year in Bali
          </motion.p>
          <motion.div
            className="max-w-2xl mx-auto text-center space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-secondary/80 text-lg">
              Moving to a new country is an exciting yet challenging journey, especially when you have children.
            </p>
            <p className="text-secondary/80 text-lg">
              That's where Our Year in Bali comes in — your trusted partner in making the transition to life in Bali smooth, informed, and joyful.
            </p>
            <p className="text-secondary/80 text-lg">
              Whether you're seeking the best schools, the perfect neighborhood, or simply want to understand the ins and outs of daily life in Bali, we provide the guidance you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 2 — Founder */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={simonePhoto}
                alt="Simone Collins"
                className="rounded-2xl w-full aspect-square object-cover"
              />
              <motion.p
                className="font-bold text-secondary text-sm uppercase tracking-wider mt-4 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                SIMONE COLLINS
              </motion.p>
              <motion.p
                className="text-secondary/60 text-sm italic text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Founder of Our Year in Bali
              </motion.p>
            </motion.div>

            {/* Right: Text */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.p
                className="text-secondary/80 text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Simone Collins is a mother of three who moved to Bali in 2020. What started as a personal journey to find the best education for her children evolved into a mission to help other families navigate the exciting transition to island life.
              </motion.p>
              <motion.p
                className="text-secondary/80 text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Her platform, Our Year in Bali, has become the go-to resource for expat families seeking authentic guidance, local insights, and practical support for making Bali their home. Through her work, Simone has helped hundreds of families discover the magic of raising children in Bali.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3 — Membership Services */}
      <section className="py-16 md:py-24 bg-[#2D6E6E]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.h2
            className="font-display font-bold text-3xl md:text-4xl text-white text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Membership Services
          </motion.h2>

          <motion.img
            src={membershipProducts}
            alt="Membership Products"
            className="rounded-2xl w-full object-cover"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />

          <motion.ul
            className="space-y-4 text-white/90 text-base max-w-3xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.li variants={staggerItem} className="flex gap-3 items-start">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
              <span>Curated Digital Guidebooks and resources covering housing, schools, settling in, cost of living and more</span>
            </motion.li>
            <motion.li variants={staggerItem} className="flex gap-3 items-start">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
              <span>The Bali Insider Directory with 150+ trusted contacts with key introductions to carefully vetted professionals in visas, healthcare, real estate, legal services, staff and more</span>
            </motion.li>
            <motion.li variants={staggerItem} className="flex gap-3 items-start">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
              <span>Personalised consultations with founder Simone</span>
            </motion.li>
          </motion.ul>

          <motion.p
            className="text-white/80 text-base mt-8 text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Our membership is designed to give you everything you need to make your Bali move a success. From comprehensive guides to personal support, we're with you every step of the way.
          </motion.p>

          <motion.div
            className="text-center mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <a href="https://ouryearinbali.com/our-services/" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-primary text-secondary hover:bg-primary/90 rounded-full px-8 font-bold shadow-lg inline-flex items-center gap-2"
              >
                Check out the Memberships
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Section 4 — Book a Free Discovery Call */}
      <section className="py-16 md:py-24 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.h2
                className="font-display font-bold text-3xl text-secondary mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                Book a Free Discovery Call
              </motion.h2>
              <motion.p
                className="text-secondary/80 mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Ready to take the first step towards your Bali adventure? Schedule a free discovery call with Our Year in Bali to discuss your family's unique needs and how we can support your move.
              </motion.p>
              <motion.p
                className="text-secondary/80 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Whether you have questions about schools, housing, or the logistics of relocating with children, Simone is here to help you explore your options.
              </motion.p>

              {/* Contact Info */}
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <a href="mailto:hello@ouryearinbali.com" className="flex items-center gap-3 text-secondary/80 hover:text-secondary transition-colors">
                  <Mail size={18} />
                  <span>hello@ouryearinbali.com</span>
                </a>
                <a href="tel:+61403498533" className="flex items-center gap-3 text-secondary/80 hover:text-secondary transition-colors">
                  <Phone size={18} />
                  <span>+61403 498 533</span>
                </a>
                <a href="https://www.ouryearinbali.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-secondary/80 hover:text-secondary transition-colors">
                  <Globe size={18} />
                  <span>www.ouryearinbali.com</span>
                </a>
                <div className="flex items-center gap-3 text-secondary/80">
                  <Globe size={18} />
                  <span>@ouryearinbali</span>
                </div>
              </motion.div>

              <motion.div
                className="mt-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <a href="https://ouryearinbali.com/book-a-call/" target="_blank" rel="noopener noreferrer">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-[#2D6E6E] text-white hover:bg-[#2D6E6E]/90 rounded-full px-8 font-bold shadow-lg"
                  >
                    Book a Free Discovery Call
                  </motion.button>
                </a>
              </motion.div>
            </motion.div>

            {/* Right: Image */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-64 h-64 mx-auto overflow-hidden rounded-full"
            >
              <img
                src={simoneFounder}
                alt="Simone Collins"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5 — Family Stories */}
      <section className="py-16 md:py-24 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.h2
            className="font-display font-bold text-3xl md:text-4xl text-primary text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Family Stories They Support
          </motion.h2>

          <motion.img
            src={familyStories}
            alt="Family Stories"
            className="rounded-2xl w-full object-cover my-8"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />

          <motion.div
            className="max-w-3xl mx-auto space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-white/80 text-lg leading-relaxed">
              The Our Year in Bali community is home to families from all corners of the globe, each with their own unique story of transformation and growth. From digital nomads to established professionals, the common thread is a shared desire to create a better quality of life for their children.
            </p>
            <p className="text-white/80 text-lg leading-relaxed">
              Through the platform, families share their relocation journeys, offering candid insights into the challenges and rewards of life in Bali. These stories cover everything from finding the right school to navigating visa requirements, building a social network, and embracing the local culture.
            </p>
            <p className="text-white/80 text-lg leading-relaxed">
              Whether you're considering a move from Australia, the UK, the US, or elsewhere, you'll find relatable experiences and practical advice from families who've walked the path before you.
            </p>
            <p className="text-white/80 text-lg leading-relaxed">
              Watch heartfelt videos, read detailed blog posts, and connect with families who understand exactly what you're going through. Their stories are a testament to the vibrant, supportive expat community that awaits you in Bali.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <a href="https://ouryearinbali.com/expat-life/" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#2D6E6E] text-white hover:bg-[#2D6E6E]/90 rounded-full px-10 py-5 font-bold text-lg w-full sm:w-auto shadow-xl flex items-center justify-center gap-3"
              >
                Explore Family Stories in Bali
              </motion.button>
            </a>
            <a href="https://www.youtube.com/@OurYearinBali" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-primary text-secondary hover:bg-primary/90 rounded-full px-10 py-5 font-bold text-lg w-full sm:w-auto shadow-xl flex items-center justify-center gap-3"
              >
                Watch Relocation Stories on YouTube
              </motion.button>
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
