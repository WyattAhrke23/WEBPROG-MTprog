import { useEffect, useState } from 'react'
import { photos } from '../data/photos.js'
import Button from './Button.jsx'

const pad = (n) => String(n).padStart(2, '0')

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const close = () => setIndex(null)
  const next = () => setIndex((i) => (i + 1) % photos.length)
  const prev = () => setIndex((i) => (i - 1 + photos.length) % photos.length)

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index])

  return (
    <>
      <ul className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        {photos.map((p, i) => (
          <li key={p.id} className="flex min-h-52 flex-col border-[3px] border-line bg-surface shadow-brutal sm:flex-row">
            <figure className="relative h-48 border-b-[3px] border-line bg-banner sm:h-auto sm:w-[38%] sm:max-w-64 sm:flex-none sm:border-b-0 sm:border-r-[3px]">
              <img src={p.src} alt="" loading="lazy" decoding="async" width="300" height="300" className="absolute inset-0 size-full object-cover object-[center_30%]" />
            </figure>
            <div className="flex min-w-0 flex-col gap-2 p-4">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Photo {pad(i + 1)} / {pad(photos.length)}</p>
              <h2 className="text-xl">{p.caption}</h2>
              <p className="text-sm">{p.alt}</p>
              <div className="mt-auto pt-2">
                <Button variant="dark" onClick={() => setIndex(i)} aria-label={`View photo: ${p.caption}`}>
                  <span aria-hidden="true">▶</span> View
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {index !== null && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[rgba(1,7,54,0.94)] p-4 text-[#fcf1d0]" role="dialog" aria-modal="true" aria-label="Enlarged photo">
          <figure className="max-w-[min(100%,900px)] border-4 border-[#fcf1d0] bg-[#0d1c42] p-3 text-center">
            <img src={photos[index].src} alt={photos[index].alt} className="mx-auto block max-h-[65vh] w-auto max-w-full" />
            <figcaption className="mt-2 font-mono text-sm">{pad(index + 1)} / {pad(photos.length)} · {photos[index].caption}</figcaption>
          </figure>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button onClick={prev}>Previous</Button>
            <Button onClick={next}>Next</Button>
            <Button onClick={close}>Close</Button>
          </div>
        </div>
      )}
    </>
  )
}
