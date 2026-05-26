import { motion } from "framer-motion"

export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-10">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
            active === cat
              ? "bg-warm-terracotta text-white shadow-md shadow-warm-terracotta/20"
              : "bg-warm-vanilla text-warm-umber/70 hover:bg-warm-sand"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
