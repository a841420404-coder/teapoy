export default function Footer() {
  return (
    <footer className="bg-warm-charcoal text-warm-cream/60 py-10 text-center text-sm">
      <div className="max-w-6xl mx-auto px-6">
        <a
          href="#hero"
          className="inline-block mb-4 text-warm-cream/80 hover:text-warm-terracotta transition-colors"
        >
          ↑ 返回顶部
        </a>
        <p>&copy; {new Date().getFullYear()} 光影捕手. All rights reserved.</p>
      </div>
    </footer>
  )
}
