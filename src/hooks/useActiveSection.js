import { useEffect, useState } from "react"

export default function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0])

  useEffect(() => {
    const observers = []
    const ratios = {}

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          ratios[id] = entry.intersectionRatio
          const best = sectionIds.reduce((a, b) =>
            (ratios[a] || 0) >= (ratios[b] || 0) ? a : b
          )
          if (ratios[best] > 0) setActive(best)
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1] }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return active
}
