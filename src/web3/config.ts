'use client'
import { http } from 'wagmi'
import { mainnet, bsc, polygon, arbitrum, optimism, base } from 'wagmi/chains'
import { getDefaultConfig } from '@rainbow-me/rainbowkit'

export const config = getDefaultConfig({
  appName: 'CrossChain Bridge',
  projectId: 'YOUR_PROJECT_ID',
  chains: [mainnet, bsc, polygon, arbitrum, optimism, base],
  ssr: false,
  transports: {
    [mainnet.id]: http(),
    [bsc.id]: http(),
    [polygon.id]: http(),
    [arbitrum.id]: http(),
    [optimism.id]: http(),
    [base.id]: http(),
  },
})
