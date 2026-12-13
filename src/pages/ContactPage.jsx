import PageBanner from '../components/PageBanner.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { socials } from '../data/profile.js'

export default function ContactPage() {
  return (
    <section>
      <PageBanner title="Contact" text="Send a message or find me on GitHub and LinkedIn." />
      <ContactForm />
      <ul className="mt-6 flex flex-wrap gap-5 font-bold">
        {socials.map(({ label, href }) => (
          <li key={label}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
        ))}
      </ul>
    </section>
  )
}
