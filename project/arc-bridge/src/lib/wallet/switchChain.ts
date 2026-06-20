import { switchChain } from "@wagmi/core";
import { config } from "@/lib/wagmi";
import type { CHAINS } from "@/lib/arc/chains";

type AppChain = (typeof CHAINS)[number];

export async function switchWalletChain(chain: AppChain) {
    try {
        await switchChain(config, {
            chainId: chain.id, // ✅ now literal type
        });

        return true;
    } catch (e) {
        console.error(e);
        return false;
    }
}