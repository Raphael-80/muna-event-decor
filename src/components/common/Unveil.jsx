import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'

const curtain = {
  hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
  shown: { clipPath: 'inset(0% 0% 0% 0%)' },
}

/** Uncovers its content from the top, like a drape being let down. Runs once. */
export default function Unveil({ children, className = '', delay = 0 }) {
  if (useReducedMotion()) return <div className={className}>{children}</div>

  return (
    <m.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.12 }}>
      <m.div className="h-full" variants={curtain} transition={{ duration: 1.1, delay, ease: [0.22, 0.8, 0.2, 1] }}>
        {children}
      </m.div>
    </m.div>
  )
}
