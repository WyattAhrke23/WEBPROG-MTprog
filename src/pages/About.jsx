import PageBanner from '../components/PageBanner.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SkillsTable from '../components/SkillsTable.jsx'

export default function About() {
  return (
    <section>
      <PageBanner title="About Me" text="An IT student specializing in cybersecurity who builds small circuits and websites." />
      <p className="max-w-3xl">
        I am a cybersecurity student at Asia Pacific College. I enjoy working where hardware meets
        software, and I&apos;m always looking for ways to improve my skills in both.
      </p>
      <SectionTitle>Skills</SectionTitle>
      <SkillsTable />
    </section>
  )
}
