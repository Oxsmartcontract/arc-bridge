import { sepolia, baseSepolia } from "wagmi/chains";

export const arcTestnet = {
    id: 5042002,
    name: "Arc Testnet",
    nativeCurrency: { name: "USDC", symbol: "USDC", decimals: 6 },
    rpcUrls: {
        default: { http: ["https://rpc.arc.io"] },
    },
} as const;

export const CHAINS = [arcTestnet, sepolia, baseSepolia] as const;