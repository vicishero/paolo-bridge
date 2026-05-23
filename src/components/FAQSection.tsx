import { useState, useContext } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { I18nContext } from '../i18n'

const FAQSection = () => {
  const { t } = useContext(I18nContext)
  const [openItemId, setOpenItemId] = useState<number | null>(null)

  const faqItems = [
    { id: 1, question: t.faq1Title, answer: t.faq1Content },
    { id: 2, question: t.faq2Title, answer: t.faq2Content },
    { id: 3, question: t.faq3Title, answer: t.faq3Content },
    { id: 4, question: t.faq4Title, answer: t.faq4Content },
  ]

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <h2 className="mb-8" style={{ fontFamily: "'Open Sans', sans-serif", fontSize: '24px', fontWeight: 700, color: 'white' }}>{t.frequentlyAskedQuestions}</h2>
      <div className="border-b" style={{ borderColor: '#ef4444', boxShadow: '0 1px 0 0 rgba(239,68,68,0.2)' }}>
        {faqItems.map(item => (
          <div key={item.id} className="border-t" style={{ borderColor: '#ef4444', boxShadow: '0 1px 0 0 rgba(239,68,68,0.2)' }}>
            <button onClick={() => setOpenItemId(openItemId === item.id ? null : item.id)} className="w-full py-6 flex justify-between items-center text-left"
              style={{ backgroundColor: 'transparent' }}>
              <span className="text-base font-medium" style={{ color: 'white', fontFamily: "'Open Sans', sans-serif" }}>{item.question}</span>
              {openItemId === item.id ? <ChevronUp className="w-5 h-5 flex-shrink-0" style={{ color: '#71717a' }} />
                : <ChevronDown className="w-5 h-5 flex-shrink-0" style={{ color: '#71717a' }} />}
            </button>
            <AnimatePresence>
              {openItemId === item.id && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="pb-6 text-sm leading-relaxed" style={{ color: '#a1a1aa', fontFamily: "'Open Sans', sans-serif" }}>
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FAQSection
