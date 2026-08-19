import { motion } from 'framer-motion'
import { cx } from '../../lib/format'

/**
 * حاوية موحّدة لشاشات التطبيق.
 * `hasCta` يضيف مساحة سفلية تكفي لشريط الإجراء وشريط التنقل على الجوال.
 */
export default function Screen({ children, hasCta = false, wide = false, className }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cx(
        'mx-auto px-5 pt-6',
        wide ? 'max-w-[80rem]' : 'max-w-[68rem]',
        hasCta ? 'pb-[11rem] md:pb-16' : 'pb-[6.5rem] md:pb-16',
        className,
      )}
    >
      {children}
    </motion.main>
  )
}
