'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Company } from '../lib/supabaseClient'
import { MBTI_DESC } from '../lib/mbti'

interface DetailModalProps {
  isOpen: boolean
  onClose: () => void
  company: Company | null
}

export default function DetailModal({ isOpen, onClose, company }: DetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus()
    }
  }, [isOpen])

  if (!company) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={onClose}
        >
          <motion.div
            ref={modalRef}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            tabIndex={-1}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h2 id="modal-title" className="text-xl font-bold text-neutral-900">
                  {company.name}
                </h2>
                <button
                  onClick={onClose}
                  className="text-neutral-400 hover:text-neutral-600 transition-colors"
                  aria-label="モーダルを閉じる"
                >
                  ✕
                </button>
              </div>

              {company.industry && (
                <div className="mb-4">
                  <span className="text-sm text-neutral-600 bg-neutral-100 px-3 py-1 rounded-full">
                    {company.industry}
                  </span>
                </div>
              )}

              <div className="mb-4">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200">
                  {company.mbti}
                </span>
                <p className="text-sm text-neutral-600 mt-2">
                  {MBTI_DESC[company.mbti as keyof typeof MBTI_DESC] || 'MBTI情報がありません'}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-neutral-900 mb-2">企業紹介</h3>
                <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap">
                  {company.intro}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
