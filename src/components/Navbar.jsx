import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiMenu, FiX } from "react-icons/fi"

const navLinks = [
  { id: "hero", label: "首页" },
  { id: "gallery", label: "作品" },
  { id: "about", label: "关于" },
  { id: "contact", label: "联系" },
]

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-cream/80 backdrop-blur-md border-b border-warm-sand/50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#hero"
          className="text-xl font-display font-semibold text-warm-charcoal tracking-tight"
        >
          光影捕手
        </a>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-sm font-medium transition-colors duration-300 ${
                activeSection === link.id
                  ? "text-warm-terracotta"
                  : "text-warm-umber/70 hover:text-warm-terracotta"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
          className="sm:hidden p-2 text-warm-umber hover:text-warm-terracotta transition-colors cursor-pointer"
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="sm:hidden overflow-hidden bg-warm-cream/95 backdrop-blur-md border-b border-warm-sand/50"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base font-medium transition-colors duration-300 ${
                    activeSection === link.id
                      ? "text-warm-terracotta"
                      : "text-warm-umber/70"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
