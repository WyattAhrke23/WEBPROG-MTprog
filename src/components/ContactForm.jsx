import { useState } from 'react'
import Button from './Button.jsx'

const initial = { name: '', email: '', topic: 'Project inquiry', message: '' }
const MAX = 300
const field = 'w-full rounded-none border-[3px] border-line bg-bg px-2.5 py-2 text-ink'
const labelCls = 'mb-1 block font-mono text-xs font-bold uppercase tracking-wider'

function validate({ name, email, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter a valid email, like name@example.com.'
  if (message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

export default function ContactForm() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    // Opens the visitor's email app with the message filled in (no backend needed).
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:castanareswyatt@gmail.com?subject=${encodeURIComponent(form.topic)}&body=${body}`
    setForm(initial)
    setSent(true)
  }

  const err = (key) => errors[key] && <p id={`${key}-err`} role="alert" className="mt-1 font-bold text-error">{errors[key]}</p>

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-xl border-[3px] border-line bg-surface p-5 shadow-brutal">
      <div className="mb-4">
        <label htmlFor="name" className={labelCls}>Name</label>
        <input id="name" name="name" type="text" value={form.name} onChange={handleChange} className={field} aria-invalid={!!errors.name} aria-describedby="name-err" />
        {err('name')}
      </div>
      <div className="mb-4">
        <label htmlFor="email" className={labelCls}>Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={field} aria-invalid={!!errors.email} aria-describedby="email-err" />
        {err('email')}
      </div>
      <div className="mb-4">
        <label htmlFor="topic" className={labelCls}>Topic</label>
        <select id="topic" name="topic" value={form.topic} onChange={handleChange} className={field}>
          <option>Project inquiry</option><option>Internship</option><option>Just saying hi</option>
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="message" className={labelCls}>Message</label>
        <textarea id="message" name="message" rows="4" maxLength={MAX} value={form.message} onChange={handleChange} className={field} aria-invalid={!!errors.message} aria-describedby="message-err" />
        <small>{form.message.length}/{MAX} characters</small>
        {err('message')}
      </div>
      {sent && <p role="status" className="mb-3 font-bold">Your email app should open with the message ready to send.</p>}
      <Button type="submit">Send message</Button>
    </form>
  )
}
