import { useState, useContext } from 'react'
import { ArrowRightLeft, Globe, ChevronDown, Wallet, LogOut } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { I18nContext, LangCode } from '../i18n'

const locales = [
  { code: 'zh' as LangCode, name: '简体中文' },
  { code: 'en' as LangCode, name: 'English' },
]

const Header = () => {
  const [localeDropdownOpen, setLocaleDropdownOpen] = useState(false)
  const [walletDropdownOpen, setWalletDropdownOpen] = useState(false)
  const { currentLang, setCurrentLang, t } = useContext(I18nContext)
  const currentLangInfo = locales.find(l => l.code === currentLang)!

  const account = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()

  const formatAddress = (addr: string) => {
    if (!addr) return ''
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  return (
    <div className="w-full">
      <header className="w-full" style={{ 
        backgroundColor: '#0a0a0a', 
        borderBottom: '1px solid #ef4444',
        boxShadow: '0 1px 3px 0 rgba(239,68,68,0.25)'
      }}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          {/* Logo 区域 */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9">
              <img src="/paulcoinblack.jpg" alt="PAULO" className="w-7 h-7 object-contain" />
            </div>
            <span style={{ 
              fontFamily: "'Open Sans', sans-serif",
              fontSize: '18px',
              fontWeight: 700,
              color: 'white',
            }}>
              {t.siteTitle}
            </span>
          </div>

          {/* 右侧操作 */}
          <div className="flex items-center gap-3">
            {/* 多语言切换 */}
            <div className="relative">
              <button
                onClick={() => setLocaleDropdownOpen(!localeDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors"
                style={{ color: '#a1a1aa', fontFamily: "'Open Sans', sans-serif", fontSize: '13px' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#18181b'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <Globe className="w-5 h-5" />
                <span className="hidden sm:inline">{currentLangInfo.name}</span>
                <ChevronDown className="hidden sm:block w-3.5 h-3.5" />
              </button>

              <AnimatePresence>
                {localeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 top-12 w-40 rounded-xl overflow-hidden z-50 border"
                    style={{ backgroundColor: '#101010', borderColor: '#27272a' }}
                  >
                    {locales.map(locale => (
                      <button
                        key={locale.code}
                        onClick={() => { setCurrentLang(locale.code); setLocaleDropdownOpen(false) }}
                        className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                          locale.code === currentLang ? 'font-bold' : ''
                        }`}
                        style={{ 
                          color: locale.code === currentLang ? 'white' : '#a1a1aa',
                          fontFamily: "'Open Sans', sans-serif",
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#18181b'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        {locale.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 钱包连接按钮 完全自定义 零RainbowKit */}
            <div className="relative">
              {!account.isConnected ? (
                <motion.button whileTap={{ scale: 0.95 }} onClick={() => connect({ connector: injected() })}
                  className="flex items-center gap-2 px-5 py-2.5 font-semibold text-sm"
                  style={{ backgroundColor: '#22c55e', color: 'white', borderRadius: '3px' }}>
                  <Wallet className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.connectWallet}</span>
                </motion.button>
              ) : (
                <button onClick={() => setWalletDropdownOpen(!walletDropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors"
                  style={{ backgroundColor: '#18181b', color: 'white' }}>
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-600 to-gray-800" />
                  <span className="text-sm hidden sm:inline font-medium">{formatAddress(account.address!)}</span>
                  <ChevronDown className="w-3.5 h-3.5 hidden sm:block" />
                </button>
              )}

              <AnimatePresence>
                {walletDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 top-12 w-52 rounded-xl overflow-hidden z-50 border"
                    style={{ backgroundColor: '#101010', borderColor: '#27272a' }}>
                    <button onClick={() => { disconnect(); setWalletDropdownOpen(false); }}
                      className="w-full px-4 py-3 flex items-center gap-3 text-left text-sm transition-colors"
                      style={{ color: '#ef4444' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#18181b'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                      <LogOut className="w-4 h-4" />
                      {t.disconnect}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}

export default Header
