import { useState, useContext } from 'react'
import { ArrowDownUp, Settings, ChevronDown } from 'lucide-react'
import { useAccount, useBalance } from 'wagmi'
import { formatUnits, parseUnits, erc20Abi } from 'viem'
import { motion } from 'framer-motion'
import Header from './components/Header'
import FAQSection from './components/FAQSection'
import Footer from './components/Footer'
import type { TokenInfo, BridgeTransaction } from './types'
import { SUPPORTED_FROM_CHAINS, SUPPORTED_TO_CHAINS } from './constants/chains'
import TokenSelectorModal from './components/TokenSelectorModal'
import TransactionConfirmModal from './components/TransactionConfirmModal'
import TransactionHistory from './components/TransactionHistory'
import { I18nContext } from './i18n'

const defaultPauloToken: TokenInfo = {
  address: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D' as const,
  symbol: 'PAULO',
  name: 'Paulo Token',
  decimals: 18,
  icon: '',
  balance: 0n,
}

const defaultUsdcToken: TokenInfo = {
  address: '0xA0b86991c6218b36c1d19d4a2e9eb0ce3606eb48' as const,
  symbol: 'USDC',
  name: 'USD Coin',
  decimals: 6,
  icon: '',
  balance: 0n,
}

const initialFromToken = { ...defaultPauloToken }

function App() {
  const { t, currentLang } = useContext(I18nContext)
  const account = useAccount()
  const [fromChain, setFromChain] = useState(SUPPORTED_FROM_CHAINS[0])
  const [toChain] = useState(SUPPORTED_TO_CHAINS[0])
  const [selectedFromToken, setSelectedFromToken] = useState<TokenInfo | null>(initialFromToken)
  const [fromAmount, setFromAmount] = useState('')
  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false)
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false)
  const [transactions, setTransactions] = useState<BridgeTransaction[]>([])
  const [isHistoryPanelOpen, setIsHistoryPanelOpen] = useState(false)

  // 本地化链名
  const chainNameLocalized = (chainId: number) => {
    if (chainId === 5757) return t.stacks
    if (chainId === 56) return t.bsc
    return t.polygon
  }

  // 读取选中源代币余额
  const { data: tokenBalanceData, refetch: refetchTokenBalance } = useBalance({
    address: account.address,
    token: selectedFromToken?.address,
    query: { enabled: !!account.address && !!selectedFromToken?.address },
    chainId: fromChain?.id,
  })

  // 原生链币余额
  const { data: nativeBalanceData } = useBalance({
    address: account.address,
    query: { enabled: !!account.address },
    chainId: fromChain?.id,
  })

  const displayTokenBalance = (() => {
    if (!tokenBalanceData) return '0.0'
    return formatUnits(tokenBalanceData.value, tokenBalanceData.decimals)
  })()

  const numericAmount = parseFloat(fromAmount) || 0
  const estimatedFee = numericAmount * 0.001
  const estimatedTime = fromChain?.id === 5757 
    ? (currentLang === 'zh' ? `15-20 ${t.minutes}` : `15-20 ${t.minutes}`)
    : (currentLang === 'zh' ? `3-5 ${t.minutes}` : `3-5 ${t.minutes}`)

  const openTokenSelector = () => setIsTokenModalOpen(true)

  const handleSelectToken = (token: TokenInfo, selectedNetworkId: string) => {
    const matchedChain = SUPPORTED_FROM_CHAINS.find(chain => {
      if (selectedNetworkId === 'stacks' && chain.id === 5757) return true
      if (selectedNetworkId === 'bsc' && chain.id === 56) return true
      return false
    })
    if (matchedChain) setFromChain(matchedChain)
    setSelectedFromToken(token)
    refetchTokenBalance()
  }

  const canSubmit = account.isConnected && fromChain && toChain && selectedFromToken && fromAmount !== '' && Number(fromAmount) > 0

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0a0a' }}>
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="max-w-md mx-auto mb-12">
          {/* 跨链交互核心卡片 - 极简主流DeFi风格 */}
          <div className="w-full rounded-3xl p-6" style={{ 
            backgroundColor: '#101010', 
            border: '1px solid #ef4444',
            boxShadow: '0 0 0 1px rgba(239,68,68,0.1), 0 4px 12px 0 rgba(239,68,68,0.15)'
          }}>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold" style={{ fontFamily: "'Open Sans', sans-serif", color: 'white' }}>{t.crossChain}</h1>
              <div className="flex items-center gap-4">
                <button onClick={() => setIsHistoryPanelOpen(true)} className="text-sm transition-colors" style={{ color: '#a1a1aa', fontFamily: "'Open Sans', sans-serif" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}>
                  {t.history}
                </button>
                <button className="transition-colors" style={{ color: '#a1a1aa' }}>
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 源链面板 - 上面显示余额 */}
            <div className="rounded-2xl p-5 mb-4" style={{ backgroundColor: '#18181b' }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span style={{ color: '#a1a1aa', fontFamily: "'Open Sans', sans-serif", fontSize: '13px' }}>{t.from}</span>
                  {fromChain?.icon && <img src={fromChain.icon} alt="" className="w-4 h-4 rounded-full" />}
                  <span className="text-sm" style={{ color: 'white' }}>{chainNameLocalized(fromChain?.id)}</span>
                </div>
                {/* 余额显示 */}
                <p className="text-sm" style={{ color: '#a1a1aa' }}>
                  {t.balance}: <span className="text-white">{displayTokenBalance}</span>
                </p>
              </div>

              <div className="flex justify-between items-center">
                <button onClick={openTokenSelector} className="flex items-center gap-2 rounded-xl px-3 py-2" style={{ backgroundColor: '#27272a' }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm" style={{ backgroundColor: 'white' }}>
                    <span style={{ color: '#0a0a0a', fontWeight: 700 }}>
                      {selectedFromToken?.symbol?.charAt(0) || 'T'}
                    </span>
                  </div>
                  <span className="font-bold text-lg" style={{ color: 'white', fontFamily: "'Open Sans', sans-serif" }}>{selectedFromToken?.symbol || 'PAULO'}</span>
                  <ChevronDown className="w-4 h-4" style={{ color: '#71717a' }} />
                </button>

                <input type="text" value={fromAmount} onChange={(e) => setFromAmount(e.target.value)} 
                  placeholder="0.0"
                  className="text-right bg-transparent text-3xl outline-none w-36" style={{ color: 'white', fontFamily: "'Open Sans', sans-serif" }} />
              </div>
            </div>

            {/* 中间交换按钮 */}
            <div className="flex justify-center -my-3 relative z-10">
              <motion.button whileTap={{ scale: 0.9 }}
                className="p-3 rounded-full" style={{ backgroundColor: '#18181b', border: '1px solid #27272a' }}>
                <ArrowDownUp className="w-5 h-5" style={{ color: 'white' }} />
              </motion.button>
            </div>

            {/* 目标链面板 - 自动同步源代币，不提供选择入口 */}
            <div className="rounded-2xl p-5 mt-4 mb-6" style={{ backgroundColor: '#18181b', opacity: 0.85 }}>
              <div className="flex items-center gap-2 mb-4">
                <span style={{ color: '#a1a1aa', fontFamily: "'Open Sans', sans-serif", fontSize: '13px' }}>{t.to}</span>
                {toChain?.icon && <img src={toChain.icon} alt="" className="w-4 h-4 rounded-full" />}
                <span className="text-sm" style={{ color: '#a1a1aa' }}>{chainNameLocalized(toChain?.id)}</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 rounded-xl px-3 py-2" style={{ backgroundColor: '#27272a' }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm" style={{ backgroundColor: 'white' }}>
                    <span style={{ color: '#0a0a0a', fontWeight: 700 }}>
                      {selectedFromToken?.symbol?.charAt(0) || 'P'}
                    </span>
                  </div>
                  <span className="font-bold text-lg" style={{ color: 'white', fontFamily: "'Open Sans', sans-serif" }}>{selectedFromToken?.symbol || 'PAULO'}</span>
                </div>
                <input type="text" value={fromAmount} readOnly placeholder="0.0"
                  className="text-right bg-transparent text-3xl outline-none w-36" style={{ color: 'white', fontFamily: "'Open Sans', sans-serif", opacity: 0.75 }} />
              </div>
            </div>

            {/* 手续费信息 */}
            <div className="mb-6 space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span style={{ color: '#71717a', fontFamily: "'Open Sans', sans-serif" }}>{t.bridgeFee}</span>
                <span style={{ color: 'white' }}>{estimatedFee.toFixed(6)} MATIC</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span style={{ color: '#71717a', fontFamily: "'Open Sans', sans-serif" }}>{t.eta}</span>
                <span style={{ color: '#a1a1aa' }}>~{estimatedTime}</span>
              </div>
            </div>

            {/* 底部主按钮 */}
            <motion.button whileTap={{ scale: 0.97 }} disabled={!canSubmit} onClick={() => setIsConfirmModalOpen(true)}
              className="w-full py-4 rounded-full font-semibold text-base transition-all"
              style={{ 
                backgroundColor: canSubmit ? 'white' : '#18181b',
                color: canSubmit ? '#0a0a0a' : '#71717a',
                fontFamily: "'Open Sans', sans-serif",
              }}>
              {!account.isConnected ? t.connectWallet : (!selectedFromToken ? t.selectToken : t.bridge)}
            </motion.button>
          </div>
        </div>

        <FAQSection />
      </main>

      <Footer />

      <TokenSelectorModal isOpen={isTokenModalOpen} onClose={() => setIsTokenModalOpen(false)}
        onSelectToken={handleSelectToken} selectedToken={selectedFromToken} />

      <TransactionConfirmModal isOpen={isConfirmModalOpen} onClose={() => setIsConfirmModalOpen(false)}
        fromChain={fromChain} toChain={toChain} token={selectedFromToken} amount={fromAmount}
        estimatedFee={estimatedFee.toFixed(4)}
        onConfirm={() => {
          const newTx: BridgeTransaction = {
            id: `${Date.now()}`, fromChainId: fromChain.id, toChainId: toChain.id,
            tokenSymbol: selectedFromToken!.symbol,
            amount: parseUnits(fromAmount, selectedFromToken?.decimals || 18),
            sender: account.address!, receiver: account.address!, nonce: 0n,
            status: 'pending', createdAt: Date.now(),
          }
          setTransactions(prev => [newTx, ...prev])
          setIsConfirmModalOpen(false)
          setIsHistoryPanelOpen(true)
        }} />

      <TransactionHistory isOpen={isHistoryPanelOpen} onClose={() => setIsHistoryPanelOpen(false)} transactions={transactions} />
    </div>
  )
}

export default App
