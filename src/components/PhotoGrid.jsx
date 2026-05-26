import { motion } from "framer-motion"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function PhotoGrid({ photos, onPhotoClick }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      {photos.map((photo, index) => (
        <motion.div
          key={photo.id}
          variants={item}
          layout
          className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-warm-vanilla cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
          onClick={() => onPhotoClick(index)}
        >
          <img
            src={photo.src}
            alt={photo.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
            <div>
              <p className="text-white font-medium text-sm">{photo.title}</p>
              <p className="text-white/70 text-xs mt-1">{photo.category}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
