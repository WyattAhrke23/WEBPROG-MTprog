import useGithubRepos from '../hooks/useGithubRepos.js'
import { GITHUB_USER } from '../data/profile.js'

export default function GithubRepos() {
  const { repos, loading, error } = useGithubRepos(GITHUB_USER)

  if (loading) return <p role="status">Loading repositories…</p>
  if (error) return <p role="alert" className="font-bold text-error">Could not load repositories: {error}. Try refreshing the page.</p>
  if (repos.length === 0) return <p>No public repositories yet.</p>

  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {repos.map(({ id, name, description, html_url, language, stargazers_count }) => (
        <li key={id} className="border-[3px] border-line bg-surface p-3.5 shadow-[4px_4px_0_var(--shadow)]">
          <a href={html_url} target="_blank" rel="noreferrer" className="font-bold">{name}</a>
          <p className="text-sm">{description ?? 'No description provided.'}</p>
          <p className="mt-1 font-mono text-xs text-muted">{language ?? 'Mixed'} · ★ {stargazers_count}</p>
        </li>
      ))}
    </ul>
  )
}
