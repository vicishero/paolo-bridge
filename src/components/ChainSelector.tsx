import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ChainInfo } from '../types'

interface ChainSelectorProps {
  selectedChain: ChainInfo | null
  onSelect: (chain: ChainInfo) => void
  label: string
  chains: ChainInfo[]
}

const ChainSelector = ({ selectedChain, onSelect, label, chains }: ChainSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="w-full relative">
      <label className="text-sm text-gray-400 mb-2 block">{label}</label>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-dark-700 hover:bg-dark-600 transition-colors rounded-xl px-4 py-3 flex justify-between items-center"
      >
        {selectedChain ? (
          <div className="flex items-center gap-3">
            {selectedChain.icon && <img src={selectedChain.icon} alt={selectedChain.name} className="w-6 h-6 rounded-full" />}
            <span className="text-white font-medium">{selectedChain.name}</span>
          </div>
        ) : (
          <span className="text-gray-400">选择链</span>
        )}
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute mt-2 w-full bg-dark-800 border border-dark-600 rounded-xl z-50 max-h-60 overflow-y-auto"
          >
            {chains.map(chain => (
              <button
                key={chain.id}
                onClick={() => {
                  onSelect(chain)
                  setIsOpen(false)
                }}
                className="w-full px-4 py-3 hover:bg-dark-700 flex items-center gap-3 transition-colors"
              >
                {chain.icon && <img src={chain.icon} alt={chain.name} className="w-6 h-6 rounded-full" />}
                <span className="text-white">{chain.name}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ChainSelector
