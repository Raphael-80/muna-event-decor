import { Link } from 'react-router-dom'

const variants = {
  dark: 'bg-obsidian text-soft hover:bg-bronze',
  light: 'bg-parchment text-obsidian hover:bg-soft',
}

/** Renders a route link, an external link or a button, depending on its props. */
export default function Button({ to, href, variant = 'dark', className = '', children, ...props }) {
  const classes = `inline-flex min-h-14 items-center justify-center gap-3 px-8 text-[0.95rem] font-semibold transition-colors duration-300 active:translate-y-px ${variants[variant]} ${className}`

  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={classes} {...props}>{children}</a>
  return <button type="button" className={classes} {...props}>{children}</button>
}
