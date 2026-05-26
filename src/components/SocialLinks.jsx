import socialLinks from "../data/socialLinks"

export default function SocialLinks() {
  return (
    <div className="flex gap-5">
      {socialLinks.map((link) => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className="p-3 rounded-full bg-warm-vanilla text-warm-terracotta hover:bg-warm-terracotta hover:text-white transition-all duration-300 cursor-pointer"
        >
          <link.icon size={22} />
        </a>
      ))}
    </div>
  )
}
