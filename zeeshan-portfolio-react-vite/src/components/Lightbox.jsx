import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ items, index, onClose, onIndex }) {
  const open = index !== null
  const go = (d) => onIndex((index + d + items.length) % items.length)
  useEffect(() => {
    if (!open) return
    const key = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', key) }
  })
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="lb" role="dialog" aria-modal="true" aria-label="Image preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <button className="lb-x" aria-label="Close" onClick={onClose}><X /></button>
          <button className="lb-nav l" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1) }}><ChevronLeft /></button>
          <motion.figure key={index} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()}>
            <img src={items[index].src} alt={items[index].caption} />
            <figcaption>{items[index].caption} <span>{index + 1} / {items.length}</span></figcaption>
          </motion.figure>
          <button className="lb-nav r" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1) }}><ChevronRight /></button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
