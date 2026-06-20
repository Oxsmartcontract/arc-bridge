import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { defineChain } from "viem";

export const arcTestnet = defineChain({
    id: 5042002, // اگر Circle/Arc ID متفاوت بود، همینو replace کن
    name: "Arc Testnet",
    network: "arc-testnet",
    nativeCurrency: {
        name: "USDC",
        symbol: "USDC",
        decimals: 6,
    },
    rpcUrls: {
        default: {
            http: ["https://rpc.testnet.arc.network"], // 👈 RPC پیشنهادی
        },
        public: {
            http: ["https://rpc.testnet.arc.network"],

        },
    },
});

export const config = getDefaultConfig({
    appName: "Arc Bridge",
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_ID!,
    chains: [arcTestnet],
    ssr: true,
});