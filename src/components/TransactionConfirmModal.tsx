import { X, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ChainInfo, TokenInfo } from '../types'

const allSupportedChains: ChainInfo[] = [
  {
    id: 5757,
    name: 'Stacks',
    symbol: 'STX',
    icon: 'https://icons.llamao.fi/icons/chains/rsz_stacks.jpg',
    rpcUrl: 'https://stacks.blockchain.ai',
  },
  {
    id: 56,
    name: 'BNB Chain',
    symbol: 'BNB',
    icon: 'https://icons.llamao.fi/icons/chains/rsz_binance.jpg',
    rpcUrl: 'https://bsc-dataseed.binance.org',
  },
  {
    id: 137,
    name: 'Polygon',
    symbol: 'MATIC',
    icon: 'https://icons.llamao.fi/icons/chains/rsz_polygon.jpg',
    rpcUrl: 'https://polygon.llamarpc.com',
  },
]

interface TransactionConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  fromChain: ChainInfo | null
  toChain: ChainInfo | null
  token: TokenInfo | null
  amount: string
  estimatedFee: string
  onConfirm: () => void
}

const TransactionConfirmModal = ({ isOpen, onClose, fromChain, toChain, token, amount, estimatedFee, onConfirm }: TransactionConfirmModalProps) => {
  if (!fromChain || !toChain || !token) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="rounded-2xl w-full max-w-md p-6"
            style={{ 
              backgroundColor: '#101010', 
              border: '1px solid #ef4444',
              boxShadow: '0 0 0 1px rgba(239,68,68,0.1), 0 6px 20px 0 rgba(239,68,68,0.15)'
            }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">确认跨链转账</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 转账概览 */}
            <div className="bg-dark-700 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  {fromChain.icon && <img src={fromChain.icon} alt={fromChain.name} className="w-8 h-8 rounded-full" />}
                  <span className="text-white">{fromChain.name}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-blue-400" />
                <div className="flex items-center gap-3">
                  {toChain.icon && <img src={toChain.icon} alt={toChain.name} className="w-8 h-8 rounded-full" />}
                  <span className="text-white">{toChain.name}</span>
                </div>
              </div>

              <div className="text-center py-4">
                <p className="text-3xl font-bold text-white mb-2">
                  {amount} {token.symbol}
                </p>
                <p className="text-sm text-gray-400">
                  ≈ ${token.price ? (Number(amount) * token.price).toFixed(2) : '0.00'}
                </p>
              </div>
            </div>

            {/* 交易详情 */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">预估手续费</span>
                <span className="text-white">{estimatedFee} ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">预计到账时间</span>
                <span className="text-white">3-5 分钟</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">接收地址</span>
                <span className="text-white text-xs">和转出地址相同</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 mb-6">
              确认后将弹出钱包签名窗口，请确认交易信息无误后签名发送
            </p>

            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="flex-1 py-3 bg-dark-700 hover:bg-dark-600 rounded-xl text-white font-medium transition-colors"
              >
                取消
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={onConfirm}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-bold transition-colors"
              >
                确认转账
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default TransactionConfirmModal
