// 链信息类型
export interface ChainInfo {
  id: number
  name: string
  symbol: string
  icon: string
  rpcUrl: string
  bridgeContractAddress?: string
}

// 代币信息类型
export interface TokenInfo {
  address: `0x${string}`
  symbol: string
  name: string
  decimals: number
  icon: string
  balance: bigint
  price?: number
}

// 跨链交易记录类型
export interface BridgeTransaction {
  id: string
  fromChainId: number
  toChainId: number
  tokenSymbol: string
  amount: bigint
  sender: `0x${string}`
  receiver: `0x${string}`
  nonce: bigint
  status: 'pending' | 'confirming' | 'bridging' | 'completed' | 'failed'
  txHash?: `0x${string}`
  bridgeTxHash?: `0x${string}`
  createdAt: number
}
