import { useEffect } from 'react'
import Button from './Button.jsx'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const { title, category, course, desc, tags, image, imageAlt, link, repo } = project
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-[rgba(1,7,54,0.94)] p-4"
      role="dialog" aria-modal="true" aria-label={title}
      onClick={onClose}
    >
      <div className="max-h-full w-full max-w-lg overflow-y-auto border-4 border-[#fcf1d0] bg-[#0d1c42] p-5 text-[#fcf1d0]" onClick={(e) => e.stopPropagation()}>
        {image && <img src={image} alt={imageAlt ?? ''} className="mb-3 aspect-video w-full border-[3px] border-[#fcf1d0] object-cover object-top" />}
        <p className="font-mono text-xs uppercase tracking-widest">{category}{course && ` · ${course}`}</p>
        <h2 className="my-2 text-3xl">{title}</h2>
        <p className="mb-3">{desc}</p>
        <p className="mb-4 font-mono text-sm">Built with: {tags.join(', ')}</p>
        <div className="flex flex-wrap gap-3">
          {link && <Button href={link} target="_blank" rel="noreferrer">Live site</Button>}
          {repo && <Button href={repo} target="_blank" rel="noreferrer">Source code</Button>}
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  )
}