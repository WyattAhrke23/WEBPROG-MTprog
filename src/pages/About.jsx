import PageBanner from '../components/PageBanner.jsx'
import About from '../components/About.jsx'

export default function AboutPage() {
  return (
    <section>
      <PageBanner title="About Me" text="An IT student specializing in cybersecurity who builds small circuits and websites." />
      <About />
    </section>
  )
}