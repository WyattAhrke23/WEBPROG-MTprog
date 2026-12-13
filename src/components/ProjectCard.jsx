import Button from './Button.jsx'

export default function ProjectCard({ title, category, course, desc, tags, image, imageAlt, link, repo, onOpen }) {
  return (
    <li className="flex flex-col border-[3px] border-line bg-surface shadow-brutal">
      {image && (
        <figure className="border-b-[3px] border-line bg-banner">
          <img src={image} alt={imageAlt ?? ''} loading="lazy" decoding="async" width="1000" height="560"
               className="aspect-video w-full object-cover object-top" />
        </figure>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-widest text-muted">
          <span>{category}</span>
          {course && <span className="bg-accent px-1.5 py-0.5 font-bold text-[#010736]">{course}</span>}
        </p>
        <h3 className="text-xl">{title}</h3>
        <p className="text-sm">{desc}</p>
        <ul className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li key={t} className="bg-chip px-2 py-0.5 font-mono text-xs font-bold uppercase text-chip-text">{t}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          <Button variant="dark" onClick={onOpen} aria-label={`View details: ${title}`}>Details</Button>
          {link ? (
            <a href={link} target="_blank" rel="noreferrer" className="text-sm font-bold">Live site</a>
          ) : (
            <span className="font-mono text-xs text-muted">Not published yet</span>
          )}
          {repo && <a href={repo} target="_blank" rel="noreferrer" className="text-sm font-bold">Source</a>}
        </div>
      </div>
    </li>
  )
}