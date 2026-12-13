export default function PageBanner({ title, text, count, countLabel }) {
  return (
    <header className="mb-8 mt-5 flex flex-wrap items-end justify-between gap-4 border-4 border-line bg-banner bg-[radial-gradient(rgba(252,241,208,0.22)_1px,transparent_1.6px)] bg-[length:6px_6px] px-6 py-5 text-banner-text shadow-brutal">
      <div>
        <h1 className="text-[clamp(2rem,7vw,3.6rem)]">{title}</h1>
        {text && <p className="mt-2 font-semibold">{text}</p>}
      </div>
      {count !== undefined && (
        <p className="grid text-right">
          <span className="font-display text-4xl leading-none">{count}</span>
          <span className="font-mono text-xs uppercase tracking-widest">{countLabel}</span>
        </p>
      )}
    </header>
  )
}
