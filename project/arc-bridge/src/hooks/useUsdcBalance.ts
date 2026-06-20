import { useState, useCallback } from "react";
import { arc } from "@/lib/arc/bridge";
import { useAccount, useChainId } from "wagmi";

export function useUsdcBalance() {
    const { address } = useAccount();
    const chainId = useChainId();

    const [balance, setBalance] = useState("0");

    const fetchBalance = useCallback(async () => {
        if (!address) return;

        try {
            const res = await arc.unifiedBalance.getBalances({
                token: "USDC",
                sources: {
                    account: address,
                    chain: chainId,
                } as any,
            });

            const raw: any = res;

            const value =
                raw?.balances?.[chainId]?.amount ??
                raw?.total ??
                raw?.amount ??
                "0";

            setBalance(String(value));
        } catch (e) {
            console.error(e);
            setBalance("0");
        }
    }, [address, chainId]);

    return { balance, fetchBalance };
}