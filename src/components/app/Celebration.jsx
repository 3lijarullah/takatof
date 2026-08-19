import { motion } from 'framer-motion'

const COLORS = ['#0E6B5C', '#2F9A86', '#EAF5F1', '#E8B54B', '#1F9D6E']

const PIECES = Array.from({ length: 18 }).map((_, i) => ({
  id: i,
  x: (i * 5.7) % 100,
  delay: (i % 6) * 0.12,
  size: 6 + (i % 3) * 3,
  color: COLORS[i % COLORS.length],
  rotate: (i % 2 ? 1 : -1) * (120 + i * 10),
}))

/** احتفال خفيف — يعمل مرة واحدة ولا يعيق التفاعل. */
export default function Celebration() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] overflow-hidden">
      {PIECES.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -40, opacity: 0, rotate: 0 }}
          animate={{ y: 420, opacity: [0, 1, 1, 0], rotate: p.rotate }}
          transition={{ duration: 2.6, delay: p.delay, ease: 'easeIn' }}
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 1.6,
            background: p.color,
            borderRadius: 2,
          }}
          className="absolute top-0"
        />
      ))}
    </div>
  )
}
