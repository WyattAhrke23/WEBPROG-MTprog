import { socials } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="mt-12 border-t-4 border-[#455b8a] bg-[#010736] font-mono text-xs text-[#fcf1d0]">
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap justify-between gap-x-6 gap-y-2 px-4 py-4">
        <p>&copy; 2026 Yisrael Wyatt Castañares. Built with React + Tailwind.</p>
        <ul className="flex gap-4">
          {socials.map(({ label, href }) => (
            <li key={label}><a href={href} className="!text-[#ffb070]">{label}</a></li>
          ))}
        </ul>
        <p>Made in Makati City, PH</p>
      </div>
    </footer>
  )
}
