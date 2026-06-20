"use client";

import { useEffect, useState } from "react";
import { arc } from "@/lib/arc/bridge";
import { createArcAdapter } from "@/lib/arc/adapter";
import { switchWalletChain } from "@/lib/wallet/switchChain";
import { useAccount } from "wagmi";

export function useBridge() {
    const { chain } = useAccount();

    const [loading, setLoading] = useState(false);
    const [quote, setQuote] = useState<any>(null);
    const [result, setResult] = useState<any>(null);

    const estimate = async ({ amount, fromChain, toChain }: any) => {
        const adapter = await createArcAdapter();

        const res = await arc.estimateBridge({
            from: { adapter, chain: fromChain },
            to: { adapter, chain: toChain },
            amount,
            token: "USDC",
        });

        setQuote(res);
        return res;
    };

    const bridge = async ({ amount, fromChain, toChain }: any) => {
        setLoading(true);

        try {
            const adapter = await createArcAdapter();

            const res = await arc.bridge({
                from: { adapter, chain: fromChain },
                to: { adapter, chain: toChain },
                amount,
                token: "USDC",
            });

            setResult(res);
            return res;
        } finally {
            setLoading(false);
        }
    };

    /**
     * 🔥 NEW: sync wallet chain with UI
     */
    const syncChain = async (chainId: any) => {
        await switchWalletChain(chainId);
    };

    return {
        bridge,
        estimate,
        loading,
        quote,
        result,
        syncChain,
        walletChain: chain,
    };
}