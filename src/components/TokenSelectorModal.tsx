import { useState } from 'react'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { TokenInfo } from '../types'

// 模拟全部支持的代币数据 - 每个网络下都同时包含USDC和PAULO
const tokensByNetwork: Record<string, (TokenInfo & { balanceDisplay: string, verified: boolean })[]> = {
  'stacks': [
    {
      address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48' as const,
      symbol: 'USDC',
      name: 'USD Coin',
      decimals: 6,
      icon: 'https://icons.llamao.fi/icons/tokens/0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48/usdc.jpg',
      balance: 12987000n,
      balanceDisplay: '12.987',
      verified: true
    },
    {
      address: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D' as const,
      symbol: 'PAULO',
      name: 'Paulo Token',
      decimals: 18,
      icon: '',
      balance: 56234000000000000000n,
      balanceDisplay: '56.234',
      verified: true
    },
  ],
  'bsc': [
    {
      address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48' as const,
      symbol: 'USDC',
      name: 'USD Coin',
      decimals: 6,
      icon: 'https://icons.llamao.fi/icons/tokens/0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48/usdc.jpg',
      balance: 25745000n,
      balanceDisplay: '25.745',
      verified: true
    },
    {
      address: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D' as const,
      symbol: 'PAULO',
      name: 'Paulo Token',
      decimals: 18,
      icon: '',
      balance: 123450000000000000000n,
      balanceDisplay: '123.456',
      verified: true
    },
  ]
}

// 网络选择配置
const networkShortcuts = [
  { id: 'stacks', name: 'Stacks', logoUrl: '/stacks_chain.png' },
  { id: 'bsc', name: 'BNB Chain', logoUrl: '/bsc_chain.png' },
]

interface TokenSelectorModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectToken: (token: TokenInfo, selectedNetworkId: string) => void
  selectedToken: TokenInfo | null
}

const TokenSelectorModal = ({ isOpen, onClose, onSelectToken, selectedToken }: TokenSelectorModalProps) => {
  const [activeNetworkId, setActiveNetworkId] = useState<string>('stacks')
  
  const currentNetworkTokens = tokensByNetwork[activeNetworkId] || []
  const currentNetworkName = networkShortcuts.find(n => n.id === activeNetworkId)?.name || ''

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
              <h3 className="text-xl font-bold text-white">选择支付币种</h3>
              <button onClick={onClose} className="text-gray-300 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-5">
              {/* 保留选择网络文案，后面动态追加当前选中的网络名称 */}
              <p className="text-white mb-4">选择网络: {currentNetworkName}</p>
              
              {/* 网络选择区域 - 靠左排列、圆形按钮、logo间距缩小一半 */}
              <div className="flex gap-4 justify-start pb-4 mb-4 border-b border-gray-800">
                {networkShortcuts.map(net => (
                  <button
                    key={net.id}
                    onClick={() => setActiveNetworkId(net.id)}
                    className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                      activeNetworkId === net.id
                        ? 'bg-black border-2 border-white scale-105' 
                        : 'bg-[#171717] border border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <img src={net.logoUrl} alt="" className="w-10 h-10 rounded-full" />
                  </button>
                ))}
              </div>

              {/* 代币列表表头 */}
              <div className="flex justify-between items-center px-3 pb-2">
                <span className="text-[#94a3b8] text-sm">代币</span>
                <span className="text-white text-sm">余额</span>
              </div>

              {/* 代币列表 - 当前选中网络同时显示USDC和PAULO两种代币 */}
              <div className="max-h-80 overflow-y-auto pr-1">
                {currentNetworkTokens.map(token => (
                  <button
                    key={token.address}
                    onClick={() => {
                      onSelectToken(token, activeNetworkId)
                      onClose()
                    }}
                    className={`w-full px-3 py-3.5 rounded-xl flex items-center gap-4 transition-colors ${
                      selectedToken?.address.toLowerCase() === token.address.toLowerCase()
                        ? 'bg-[#222222]'
                        : 'hover:bg-[#1f1f1f]'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {token.icon ? (
                        <img src={token.icon} alt={token.symbol} className="w-10 h-10 rounded-full" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold">
                          {token.symbol.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 text-left">
                      <p className="text-white text-lg font-bold flex items-center gap-2">
                        {token.symbol}
                      </p>
                      <p className="text-gray-500 text-sm">{token.name}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-white">{token.balanceDisplay}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default TokenSelectorModal
