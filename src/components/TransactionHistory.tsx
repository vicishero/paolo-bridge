import { X, CheckCircle, Loader2, Clock, AlertTriangle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { formatUnits } from 'viem'
import type { BridgeTransaction } from '../types'
import { SUPPORTED_FROM_CHAINS, SUPPORTED_TO_CHAINS } from '../constants/chains'

interface TransactionHistoryProps {
  isOpen: boolean
  onClose: () => void
  transactions: BridgeTransaction[]
}

const TransactionHistory = ({ isOpen, onClose, transactions }: TransactionHistoryProps) => {
  const getStatusIcon = (status: BridgeTransaction['status']) => {
    switch (status) {
      case 'pending':
        return <Loader2 className="w-5 h-5 text-white animate-spin" />
      case 'confirming':
        return <Clock className="w-5 h-5 text-white" />
      case 'bridging':
        return <Loader2 className="w-5 h-5 text-purple-400 animate-spin" />
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'failed':
        return <AlertTriangle className="w-5 h-5 text-red-400" />
    }
  }

  const getStatusText = (status: BridgeTransaction['status']) => {
    switch (status) {
      case 'pending':
        return '等待确认'
      case 'confirming':
        return '确认中'
      case 'bridging':
        return '跨链传输中'
      case 'completed':
        return '已完成'
      case 'failed':
        return '失败'
    }
  }

  const getChainById = (chainId: number) => {
    const allChains = [...SUPPORTED_FROM_CHAINS, ...SUPPORTED_TO_CHAINS]
    return allChains.find(c => c.id === chainId)
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="rounded-2xl w-full max-w-md max-h-[85vh] overflow-hidden"
            style={{ 
              backgroundColor: '#101010', 
              border: '1px solid #ef4444',
              boxShadow: '0 0 0 1px rgba(239,68,68,0.1), 0 6px 20px 0 rgba(239,68,68,0.15)'
            }}
          >
            {/* 顶部头部 */}
            <div className="flex justify-between items-center px-5 py-5 border-b border-gray-800">
              <h3 className="text-xl font-bold text-white">跨链交易记录</h3>
              <button onClick={onClose} className="text-gray-300 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-5">
              {/* 交易列表 */}
              <div className="max-h-[60vh] overflow-y-auto pr-1 space-y-3">
                {transactions.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <p>暂无交易记录</p>
                  </div>
                ) : (
                  transactions.map(tx => {
                    const fromChain = getChainById(tx.fromChainId)
                    const toChain = getChainById(tx.toChainId)
                    return (
                      <motion.div
                        key={tx.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="border border-gray-800 rounded-xl p-4"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(tx.status)}
                            <span className="text-white font-medium">{getStatusText(tx.status)}</span>
                          </div>
                          <span className="text-xs text-gray-500">
                            {formatTime(tx.createdAt)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mb-2">
                          {fromChain?.icon && <img src={fromChain.icon} alt="" className="w-5 h-5 rounded-full" />}
                          <span className="text-sm text-gray-400">{fromChain?.name}</span>
                          <div className="flex-1 border-t border-dashed border-gray-700 mx-2" />
                          {toChain?.icon && <img src={toChain.icon} alt="" className="w-5 h-5 rounded-full" />}
                          <span className="text-sm text-gray-400">{toChain?.name}</span>
                        </div>

                        <p className="text-lg font-bold text-white">
                          {formatUnits(tx.amount, 18)} {tx.tokenSymbol}
                        </p>

                        {/* 进度条 */}
                        <div className="mt-3 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-white rounded-full"
                            initial={{ width: '0%' }}
                            animate={{
                              width: tx.status === 'pending' ? '20%' :
                                     tx.status === 'confirming' ? '50%' :
                                     tx.status === 'bridging' ? '75%' :
                                     tx.status === 'completed' ? '100%' : '0%'
                            }}
                            transition={{ duration: 1, ease: 'easeInOut' }}
                          />
                        </div>
                      </motion.div>
                    )
                  })
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default TransactionHistory
