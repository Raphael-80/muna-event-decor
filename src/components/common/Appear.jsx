import * as m from 'motion/react-m'

/** A quiet fade for text blocks. Runs once. */
export default function Appear({ children, className = '', delay = 0 }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay }}
    >
      {children}
    </m.div>
  )
}
