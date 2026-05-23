# CrossChain Bridge 跨链桥前端

基于 React + Vite + TypeScript 开发的现代化跨链资产转移Web3应用。

## ✨ 核心功能
- 🔗 **多链支持**: 支持 Ethereum、BNB Chain、Polygon、Arbitrum、Optimism、Base 6条主流公链
- 👛 **钱包连接**: 集成 RainbowKit 支持 MetaMask、WalletConnect、Coinbase Wallet 等10+主流钱包
- 🔀 跨链兑换: 一键源链目标链自动校验，禁止同链跨链
- 💰 代币选择: 支持原生代币、USDC、USDT、WETH等主流ERC20代币
- 📈 余额校验: 实时链上余额查询，自动校验输入金额合法性
- 📊 交易进度: 动态跨链进度条动画，实时展示跨链各阶段状态
- 📜 交易历史: 完整跨链交易记录面板，记录所有历史跨链操作
- 🎨 现代化UI: 深色主题 + 毛玻璃效果 + Framer Motion流畅动画
- 📱 响应式设计: 完美适配桌面端和移动端

## 🛠 技术栈
- React 18 + TypeScript
- Vite 5 构建工具
- TailwindCSS 3 样式框架
- Wagmi + Viem Web3交互库
- RainbowKit 钱包连接器
- Framer Motion 动画库
- Lucide React 图标库

## 🚀 快速开始
1. 安装依赖
```bash
npm install
```

2. 配置 WalletConnect Project ID
修改 `src/web3/config.ts` 中的 `projectId` 为你自己在 [WalletConnect Cloud](https://cloud.walletconnect.com/) 申请的项目ID

3. 启动开发服务器
```bash
npm run dev
```
服务默认运行在 5175 端口

4. 生产构建
```bash
npm run build
```
构建产物输出到 `dist` 目录

## 📁 项目结构
```
crosschain-bridge/
├── src/
│   ├── components/          # 组件目录
│   │   ├── Header.tsx               # 头部导航 + 钱包连接
│   │   ├── ChainSelector.tsx        # 链选择器组件
│   │   ├── TokenSelectorModal.tsx   # 代币选择弹窗
│   │   ├── TransactionConfirmModal.tsx # 交易确认弹窗
│   │   └── TransactionHistory.tsx   # 跨链交易历史面板
│   ├── web3/                # Web3配置
│   │   └── config.ts
│   ├── constants/           # 常量数据
│   │   └── chains.ts
│   ├── types/               # 全局类型定义
│   │   └── index.ts
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # 应用入口
│   └── index.css            # 全局样式
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 🔧 后续开发扩展
- 接入真实跨链桥合约交互
- 集成跨链桥API获取实时手续费和预估完成时间
- 增加跨链交易查询功能，同步链上跨链事件状态
- 支持更多公链和Layer2网络
- 增加批准代币授权流程
- 增加Gas费价格优化逻辑
