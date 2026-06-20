import { createViemAdapterFromProvider } from "@circle-fin/adapter-viem-v2";

export async function createArcAdapter() {
    if (!window.ethereum) {
        throw new Error("No injected wallet found");
    }

    return createViemAdapterFromProvider({
        provider: window.ethereum,
    });
}