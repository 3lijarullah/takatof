import { useRef, useState } from 'react'
import { UploadCloud, FileText, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { cx } from '../../lib/format'

const kb = (bytes) => `${Math.max(1, Math.round(bytes / 1024))} KB`

export default function UploadArea({ file, onFile, onClear, disabled }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const pick = (f) => {
    if (!f) return
    onFile({ name: f.name, size: f.size })
  }

  if (file) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="flex items-center gap-4 rounded-[12px] border border-primary/30 bg-mint/50 px-5 py-4"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-primary text-white">
          <FileText size={19} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[0.9375rem] font-medium text-ink">{file.name}</div>
          <div className="num mt-0.5 text-[0.8125rem] text-muted">{kb(file.size)}</div>
        </div>
        {!disabled ? (
          <button
            type="button"
            onClick={onClear}
            aria-label="إزالة الملف"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-white hover:text-ink"
          >
            <X size={18} />
          </button>
        ) : null}
      </motion.div>
    )
  }

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          pick(e.dataTransfer.files?.[0])
        }}
        className={cx(
          'flex w-full flex-col items-center gap-2.5 rounded-[12px] border-2 border-dashed bg-white px-6 py-10 transition-colors',
          dragging ? 'border-primary bg-mint/50' : 'border-line hover:border-primary/50',
          disabled && 'opacity-60',
        )}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-mint text-primary">
          <UploadCloud size={22} strokeWidth={1.9} />
        </span>
        <span className="mt-1 text-[1rem] font-medium text-ink">ارفع مستند التمويل</span>
        <span className="text-[0.875rem] text-muted">اسحب الملف هنا أو اضغط للاختيار</span>
        <span className="num mt-1 text-[0.75rem] text-muted">يدعم PDF · JPG · PNG</span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        className="hidden"
        onChange={(e) => pick(e.target.files?.[0])}
      />
    </>
  )
}
