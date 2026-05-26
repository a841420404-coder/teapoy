import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import photos from "../data/photos"
import CategoryFilter from "./CategoryFilter"
import PhotoGrid from "./PhotoGrid"
import Lightbox from "./Lightbox"

const categories = ["全部", ...new Set(photos.map((p) => p.category))]

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("全部")
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered =
    activeCategory === "全部"
      ? photos
      : photos.filter((p) => p.category === activeCategory)

  return (
    <section id="gallery" className="py-24 bg-warm-cream">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-warm-charcoal mb-4">
            作品集
          </h2>
          <p className="text-warm-umber/60 max-w-lg mx-auto">
            每一次快门的按下，都是对美的追寻与记录
          </p>
        </motion.div>

        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onSelect={setActiveCategory}
        />

        <AnimatePresence mode="wait">
          <PhotoGrid
            key={activeCategory}
            photos={filtered}
            onPhotoClick={(index) => {
              const globalIndex = photos.indexOf(filtered[index])
              setLightboxIndex(globalIndex)
            }}
          />
        </AnimatePresence>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={photos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((i) => (i === 0 ? photos.length - 1 : i - 1))
          }
          onNext={() =>
            setLightboxIndex((i) => (i === photos.length - 1 ? 0 : i + 1))
          }
        />
      )}
    </section>
  )
}
