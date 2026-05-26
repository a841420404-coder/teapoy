import { useState } from "react"
import { motion } from "framer-motion"
import ContactForm from "./ContactForm"
import SocialLinks from "./SocialLinks"

export default function ContactSection() {
  const [status, setStatus] = useState("idle")

  const handleSubmit = (data) => {
    setStatus("sending")
    setTimeout(() => setStatus("sent"), 1500)
  }

  return (
    <section id="contact" className="py-24 bg-warm-cream">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-warm-charcoal mb-4">
            联系我
          </h2>
          <p className="text-warm-umber/60 max-w-lg mx-auto">
            无论你是想预约拍摄还是简单聊聊，都欢迎随时联系
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {status === "sent" ? (
              <div className="bg-warm-vanilla rounded-2xl p-10 text-center">
                <div className="text-warm-olive text-5xl mb-4">&#10003;</div>
                <h3 className="font-display text-xl font-semibold text-warm-charcoal mb-2">
                  消息已送达
                </h3>
                <p className="text-warm-umber/60 mb-6">
                  感谢你的留言，我会尽快回复你
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-warm-terracotta hover:text-warm-terracotta-hover text-sm font-medium transition-colors cursor-pointer"
                >
                  发送新消息
                </button>
              </div>
            ) : (
              <ContactForm
                onSubmit={handleSubmit}
                isSubmitting={status === "sending"}
              />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h3 className="font-display text-xl font-semibold text-warm-charcoal mb-6">
              社交平台
            </h3>
            <p className="text-warm-umber/60 mb-6 leading-relaxed">
              你也可以在以下平台找到我的更多作品和日常分享
            </p>
            <SocialLinks />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
