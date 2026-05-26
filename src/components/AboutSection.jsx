import { motion } from "framer-motion"
import about from "../data/about"

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-warm-vanilla">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={about.profileImage}
              alt={about.name}
              className="w-full max-w-md mx-auto aspect-[3/4] object-cover rounded-2xl shadow-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-warm-terracotta text-sm tracking-widest uppercase mb-3">
              关于我
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-warm-charcoal mb-2">
              {about.name}
            </h2>
            <p className="text-warm-umber/60 text-lg mb-6 font-display italic">
              {about.tagline}
            </p>
            <div className="space-y-4 text-warm-umber/80 leading-relaxed">
              {about.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
