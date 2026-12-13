import { useEffect, useState } from 'react'

export default function useGithubRepos(username) {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        setLoading(true)
        setError('')
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error(`GitHub responded with ${res.status}`)
        setRepos(await res.json())
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    load()
    return () => controller.abort()
  }, [username])

  return { repos, loading, error }
}
