import { useMemo, useRef, useState } from 'react'
import { projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const searchRef = useRef(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || `${p.title} ${p.desc} ${p.tags.join(' ')}`.toLowerCase().includes(q))
    )
  }, [category, query])

  const reset = () => { setCategory('All'); setQuery(''); searchRef.current?.focus() }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c} type="button" aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`cursor-pointer border-[3px] border-line px-3 py-1.5 font-mono text-xs font-bold uppercase ${
                category === c ? 'bg-accent text-[#010736]' : 'bg-surface text-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          ref={searchRef} type="search" value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects…" aria-label="Search projects"
          className="min-w-0 flex-1 basis-48 rounded-none border-[3px] border-line bg-bg px-3 py-2 text-ink"
        />
      </div>

      {filtered.length === 0 ? (
        <p>
          No projects match. <button type="button" className="cursor-pointer font-bold underline" onClick={reset}>Clear filters</button>
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {filtered.map((p) => (
            <ProjectCard key={p.id} {...p} onOpen={() => setSelected(p)} />
          ))}
        </ul>
      )}

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
