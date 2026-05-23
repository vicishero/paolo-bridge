// PAULO Bridge 全局多语言翻译配置
import { createContext } from 'react'

export interface I18nTranslations {
  siteTitle: string
  connectWallet: string
  disconnect: string
  crossChain: string
  history: string
  settings: string
  from: string
  to: string
  balance: string
  selectToken: string
  bridgeFee: string
  eta: string
  bridge: string
  transactionHistory: string
  noTransactions: string
  pending: string
  completed: string
  confirmTransaction: string
  youAreBridging: string
  fromLabel: string
  toLabel: string
  confirm: string
  cancel: string
  frequentlyAskedQuestions: string
  faq1Title: string
  faq1Content: string
  faq2Title: string
  faq2Content: string
  faq3Title: string
  faq3Content: string
  faq4Title: string
  faq4Content: string
  copyright: string
  stacks: string
  bsc: string
  polygon: string
  minutes: string
  transactionDetail: string
  amount: string
  status: string
  sendTransaction: string
}

export const translations: Record<'zh' | 'en', I18nTranslations> = {
  en: {
    siteTitle: 'PAULO Bridge',
    connectWallet: 'Connect Wallet',
    disconnect: 'Disconnect',
    crossChain: 'Cross-Chain',
    history: 'History',
    settings: 'Settings',
    from: 'From',
    to: 'To',
    balance: 'Balance',
    selectToken: 'Select Token',
    bridgeFee: 'Bridge Fee (0.1%)',
    eta: 'ETA',
    bridge: 'Bridge',
    transactionHistory: 'Transaction History',
    noTransactions: 'No transactions yet',
    pending: 'Pending',
    completed: 'Completed',
    confirmTransaction: 'Confirm Transaction',
    youAreBridging: 'You are bridging',
    fromLabel: 'From',
    toLabel: 'To',
    confirm: 'Confirm',
    cancel: 'Cancel',
    frequentlyAskedQuestions: 'Frequently Asked Questions',
    faq1Title: 'What is PAULO Bridge?',
    faq1Content: 'PAULO Bridge is a secure cross-chain bridge that allows you to transfer PAULO and USDC tokens from Stacks and BNB Chain to Polygon with low fees and fast confirmation times.',
    faq2Title: 'What is the bridge fee?',
    faq2Content: 'The bridge service charges a flat 0.1% transaction fee on the amount you are bridging, which covers network gas costs and security operations.',
    faq3Title: 'How long does a cross-chain transfer take?',
    faq3Content: 'Transferring from BNB Chain typically takes 3-5 minutes, while transferring from Stacks takes approximately 15-20 minutes to complete full confirmation.',
    faq4Title: 'Which chains are supported?',
    faq4Content: 'Currently PAULO Bridge only supports sending tokens from Stacks (STX) and BNB Chain (BSC), with all funds automatically routed to Polygon (MATIC) network.',
    copyright: '© 2025 PAULO Bridge. All rights reserved.',
    stacks: 'Stacks',
    bsc: 'BNB Chain',
    polygon: 'Polygon',
    minutes: 'minutes',
    transactionDetail: 'Transaction Detail',
    amount: 'Amount',
    status: 'Status',
    sendTransaction: 'Send Transaction',
  },
  zh: {
    siteTitle: 'PAULO Bridge',
    connectWallet: '连接钱包',
    disconnect: '断开连接',
    crossChain: '跨链转账',
    history: '历史记录',
    settings: '设置',
    from: '源链',
    to: '目标链',
    balance: '余额',
    selectToken: '选择代币',
    bridgeFee: '跨链手续费 (0.1%)',
    eta: '预计到账时间',
    bridge: '开始跨链',
    transactionHistory: '交易历史',
    noTransactions: '暂无交易记录',
    pending: '处理中',
    completed: '已完成',
    confirmTransaction: '确认交易',
    youAreBridging: '你将跨链转出',
    fromLabel: '源链',
    toLabel: '目标链',
    confirm: '确认',
    cancel: '取消',
    frequentlyAskedQuestions: '常见问题',
    faq1Title: '什么是 PAULO Bridge？',
    faq1Content: 'PAULO Bridge 是一个安全的跨链桥服务，支持将 PAULO 和 USDC 代币从 Stacks 链和 BNB Chain 快速转移到 Polygon 网络，手续费低廉，确认速度快。',
    faq2Title: '跨链手续费是多少？',
    faq2Content: '跨链服务统一收取转账金额的 0.1% 作为手续费，用于覆盖网络 Gas 费用和跨链验证安全运营成本。',
    faq3Title: '跨链转账需要多久到账？',
    faq3Content: '从 BNB Chain 转账一般只需要 3-5 分钟即可完成确认，从 Stacks 链转账大约需要 15-20 分钟完成全节点确认。',
    faq4Title: '支持哪些区块链网络？',
    faq4Content: '目前 PAULO Bridge 仅支持从 Stacks (STX) 和 BNB Chain (BSC) 转出代币，所有资金最终自动转入 Polygon (MATIC) 网络。',
    copyright: '© 2025 PAULO Bridge 保留所有权利。',
    stacks: 'Stacks 链',
    bsc: 'BNB 智能链',
    polygon: 'Polygon 网络',
    minutes: '分钟',
    transactionDetail: '交易详情',
    amount: '金额',
    status: '状态',
    sendTransaction: '发送交易',
  }
}

export type LangCode = 'zh' | 'en'

// I18n Context 类型定义
export interface I18nContextType {
  currentLang: LangCode
  setCurrentLang: (lang: LangCode) => void
  t: I18nTranslations
}

export const I18nContext = createContext<I18nContextType>({
  currentLang: 'en',
  setCurrentLang: () => {},
  t: translations.en,
})
