import PageBanner from '../components/PageBanner.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Projects from '../components/Projects.jsx'
import GithubRepos from '../components/GithubRepos.jsx'
import { projects } from '../data/projects.js'

export default function ProjectsPage() {
  return (
    <section>
      <PageBanner title="Projects" text="Filter by category, search, or open a card for details." count={projects.length} countLabel="Projects" />
      <Projects />
      <SectionTitle>Latest on GitHub</SectionTitle>
      <GithubRepos />
    </section>
  )
}
