import { useState } from "react"

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = "请输入姓名"
  if (!values.email.trim()) {
    errors.email = "请输入邮箱"
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "邮箱格式不正确"
  }
  if (!values.message.trim()) {
    errors.message = "请输入留言内容"
  } else if (values.message.trim().length < 10) {
    errors.message = "留言至少 10 个字"
  }
  return errors
}

export default function ContactForm({ onSubmit, isSubmitting }) {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (touched[name]) {
      setErrors(validate({ ...values, [name]: value }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, message: true })
    if (Object.keys(errs).length === 0) {
      onSubmit(values)
    }
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-white border border-warm-sand focus:border-warm-terracotta focus:ring-2 focus:ring-warm-terracotta/20 outline-none transition-all text-warm-umber placeholder:text-warm-umber/30"

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-warm-umber mb-1.5">
          姓名
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="你的名字"
          className={inputClass}
        />
        {touched.name && errors.name && (
          <p className="mt-1 text-sm text-warm-rose">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-warm-umber mb-1.5">
          邮箱
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="your@email.com"
          className={inputClass}
        />
        {touched.email && errors.email && (
          <p className="mt-1 text-sm text-warm-rose">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-warm-umber mb-1.5">
          留言
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="说说你的想法..."
          className={inputClass + " resize-none"}
        />
        {touched.message && errors.message && (
          <p className="mt-1 text-sm text-warm-rose">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 rounded-full bg-warm-terracotta text-white font-medium tracking-wide hover:bg-warm-terracotta-hover transition-colors duration-300 shadow-lg shadow-warm-terracotta/20 disabled:opacity-60 disabled:cursor-wait cursor-pointer"
      >
        {isSubmitting ? "发送中..." : "发送消息"}
      </button>
    </form>
  )
}
