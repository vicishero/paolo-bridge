import type { ChainInfo, TokenInfo } from '../types'

// 源链：仅支持 Stacks 和 BSC
export const SUPPORTED_FROM_CHAINS: ChainInfo[] = [
  {
    id: 5757,
    name: 'Stacks',
    symbol: 'STX',
    icon: '/stacks_chain.png',
    rpcUrl: 'https://stacks.blockchain.ai',
  },
  {
    id: 56,
    name: 'BNB Chain',
    symbol: 'BNB',
    icon: '/bsc_chain.png',
    rpcUrl: 'https://bsc-dataseed.binance.org',
  },
]

// 目标链：固定为 Polygon
export const SUPPORTED_TO_CHAINS: ChainInfo[] = [
  {
    id: 137,
    name: 'Polygon',
    symbol: 'MATIC',
    icon: 'https://icons.llamao.fi/icons/chains/rsz_polygon.jpg',
    rpcUrl: 'https://polygon.llamarpc.com',
  },
]

// 链上支持的代币列表
export const getSupportedTokens = (chainId: number): TokenInfo[] => {
  const mockAddress = '0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee' as const
  const baseTokens: TokenInfo[] = [
    {
      address: mockAddress,
      symbol: SUPPORTED_FROM_CHAINS.find(c => c.id === chainId)?.symbol || 'MATIC',
      name: 'Native Token',
      decimals: 18,
      icon: '',
      balance: 0n,
      price: 1,
    },
    {
      address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
      symbol: 'USDC',
      name: 'USD Coin',
      decimals: 6,
      icon: 'https://icons.llamao.fi/icons/tokens/0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48/usdc.jpg',
      balance: 0n,
      price: 1,
    },
    {
      address: '0xdac17f958d2ee523a2206206994597c13d831ec7',
      symbol: 'USDT',
      name: 'Tether USD',
      decimals: 6,
      icon: 'https://icons.llamao.fi/icons/tokens/0xdac17f958d2ee523a2206206994597c13d831ec7/usdt.jpg',
      balance: 0n,
      price: 1,
    },
  ]

  if (chainId === 5757) {
    baseTokens[0].symbol = 'STX'
    baseTokens[0].name = 'Stacks'
  }

  return baseTokens
}
