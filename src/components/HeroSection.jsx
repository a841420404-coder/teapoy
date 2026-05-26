import { motion } from "framer-motion"

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-warm-cream via-warm-cream to-warm-vanilla pt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center px-6 max-w-3xl"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-warm-terracotta tracking-[0.2em] text-sm font-medium mb-6 uppercase"
        >
          用镜头记录你的故事
        </motion.p>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-warm-charcoal leading-tight mb-6">
          捕捉光影
          <br />
          定格美好
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg text-warm-umber/70 mb-10 max-w-xl mx-auto leading-relaxed"
        >
          专注于人像、风光与婚礼摄影，用独特的视角为你记录生命中最珍贵的瞬间
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          href="#gallery"
          className="inline-block bg-warm-terracotta text-white px-8 py-4 rounded-full text-sm font-medium tracking-wide hover:bg-warm-terracotta-hover transition-colors duration-300 shadow-lg shadow-warm-terracotta/20"
        >
          浏览作品
        </motion.a>
      </motion.div>
    </section>
  )
}
