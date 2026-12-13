export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      className="inline-flex cursor-pointer items-center border-[3px] border-[#010736] bg-accent py-1.5 pl-2 pr-3 text-xs font-extrabold uppercase tracking-wider text-[#010736] shadow-[4px_4px_0_#455b8a] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#455b8a]"
    >
      <span aria-hidden="true" className="mr-2 grid size-6 place-items-center bg-[#010736] text-base text-[#fcf1d0]">
        {isDark ? '☼' : '☾'}
      </span>
      {isDark ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
