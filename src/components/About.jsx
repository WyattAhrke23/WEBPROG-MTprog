import SkillsTable from './SkillsTable.jsx'
import SectionTitle from './SectionTitle.jsx'

export default function About() {
  return (
    <>
      <p className="max-w-3xl">
        I am a cybersecurity student at Asia Pacific College. I enjoy working where hardware meets
        software, and I&apos;m always looking for ways to improve my skills in both.
      </p>
      <SectionTitle>Skills</SectionTitle>
      <SkillsTable />
    </>
  )
}