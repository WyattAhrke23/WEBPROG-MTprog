import { Link } from 'react-router-dom'

const base =
  'inline-block cursor-pointer border-[3px] border-line px-4 py-2.5 text-sm font-extrabold uppercase tracking-wide no-underline transition hover:translate-x-0.5 hover:translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none'
const variants = {
  primary: 'bg-accent text-[#010736] visited:text-[#010736] active:text-[#010736] shadow-[5px_5px_0_var(--btn-shadow)]',
  dark: 'bg-[#010736] text-[#fcf1d0] visited:text-[#fcf1d0] active:text-[#fcf1d0] shadow-[5px_5px_0_var(--accent)]',
}

export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button type="button" {...rest} className={cls}>{children}</button>
}
