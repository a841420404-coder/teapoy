import { useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { createPortal } from "react-dom"
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi"

export default function Lightbox({ photos, currentIndex, onClose, onPrev, onNext }) {
  const closeRef = useRef(null)
  const prevFocusRef = useRef(null)

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onPrev()
      if (e.key === "ArrowRight") onNext()
      if (e.key === "Tab") {
        const focusable = [closeRef.current]
        const first = focusable[0]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          first.focus()
        } else if (!e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          first.focus()
        }
      }
    },
    [onClose, onPrev, onNext]
  )

  useEffect(() => {
    prevFocusRef.current = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
      prevFocusRef.current?.focus()
    }
  }, [handleKeyDown])

  const photo = photos[currentIndex]

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[100] bg-warm-charcoal/95 flex items-center justify-center"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="关闭"
          className="absolute top-5 right-5 z-10 p-3 text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          <FiX size={24} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onPrev()
          }}
          aria-label="上一张"
          className="absolute left-4 z-10 p-4 text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          <FiChevronLeft size={32} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
          aria-label="下一张"
          className="absolute right-4 z-10 p-4 text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          <FiChevronRight size={32} />
        </button>

        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="max-w-[90vw] max-h-[90vh] flex flex-col items-center"
        >
          <img
            src={photo.src}
            alt={photo.title}
            className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
          />
          <div className="mt-4 text-center">
            <p className="text-white font-display text-lg">{photo.title}</p>
            <p className="text-white/50 text-sm mt-1">{photo.description}</p>
            <p className="text-white/50 text-xs mt-3">
              {currentIndex + 1} / {photos.length}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}
