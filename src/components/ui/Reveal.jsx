import { motion } from 'framer-motion'

/** ظهور خفيف عند التمرير — بلا مبالغة. */
export default function Reveal({ children, delay = 0, y = 18, className, as = 'div' }) {
  const M = motion[as] || motion.div
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </M>
  )
}
