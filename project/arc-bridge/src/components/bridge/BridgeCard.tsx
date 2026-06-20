"use client";

import { useEffect, useState } from "react";
import { useBridge } from "@/hooks/useBridge";
import { useUsdcBalance } from "@/hooks/useUsdcBalance";
import { Blockchain } from "@circle-fin/app-kit";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaucetBanner } from "./FaucetBanner";
import { ChainSelector } from "./ChainSelector";

const CHAINS = [
    { id: Blockchain.Arc_Testnet, name: "Arc Testnet", logo: "/chains/arc.png" },
    { id: Blockchain.Ethereum_Sepolia, name: "Ethereum Sepolia", logo: "/chains/eth.png" },
    { id: Blockchain.Base_Sepolia, name: "Base Sepolia", logo: "/chains/base.png" },
    { id: Blockchain.Arbitrum_Sepolia, name: "Arbitrum Sepolia", logo: "/chains/arbitrum.png" },
    { id: Blockchain.Optimism_Sepolia, name: "Optimism Sepolia", logo: "/chains/op.png" },

    { id: Blockchain.Avalanche_Fuji, name: "Avalanche Fuji", logo: "/chains/avax.png" },
];

export function BridgeCard() {
    const { bridge, estimate, loading, quote, result, syncChain } =
        useBridge();

    const { balance, fetchBalance } = useUsdcBalance();

    const [amount, setAmount] = useState("");

    const [fromChain, setFromChain] = useState(Blockchain.Arc_Testnet);
    const [toChain, setToChain] = useState(Blockchain.Ethereum_Sepolia);

    // 🔥 sync wallet + balance when chain changes
    useEffect(() => {
        syncChain(fromChain);
        fetchBalance(fromChain);
    }, [fromChain]);

    const swap = () => {
        setFromChain(toChain);
        setToChain(fromChain);
    };

    const isInvalid = fromChain === toChain;

    return (
        <div className="max-w-md mx-auto mt-16 p-6 rounded-2xl border border-white/10
      bg-gradient-to-b from-zinc-900 to-black text-white shadow-2xl">

            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-lg font-semibold">Arc Bridge</h1>
                <ConnectButton />
            </div>

            {/* Faucet (single, clean) */}
            <FaucetBanner />

            {/* Balance */}
            <div className="flex justify-between text-xs opacity-70 mt-3">
                <span>USDC Balance</span>
                <span>{balance}</span>
            </div>

            {/* Amount */}
            <div className="flex gap-2 mt-2">
                <input
                    className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                />

                <button
                    onClick={() => setAmount(balance || "0")}
                    className="px-3 rounded-xl bg-white/10 hover:bg-white/20"
                >
                    MAX
                </button>
            </div>

            {/* FROM */}
            <div className="mt-4">
                <p className="text-xs opacity-60 mb-1">From</p>
                <ChainSelector
                    value={fromChain}
                    onChange={(v: any) => setFromChain(v)}
                    chains={CHAINS}
                />
            </div>

            {/* SWAP */}
            <div className="flex justify-center my-3">
                <button
                    onClick={swap}
                    className="p-2 rounded-full bg-white/10 hover:rotate-180 transition"
                >
                    ⇅
                </button>
            </div>

            {/* TO */}
            <div>
                <p className="text-xs opacity-60 mb-1">To</p>
                <ChainSelector
                    value={toChain}
                    onChange={(v: any) => setToChain(v)}
                    chains={CHAINS}
                />
            </div>

            {/* Invalid route warning */}
            {isInvalid && (
                <p className="text-xs text-red-400 mt-2">
                    Source and destination cannot be the same chain
                </p>
            )}

            {/* Quote */}
            <button
                onClick={() => estimate({ amount, fromChain, toChain })}
                disabled={isInvalid}
                className="w-full mt-4 p-3 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40"
            >
                Get Quote
            </button>

            {quote && (
                <div className="text-xs opacity-60 mt-2">
                    Fee: {String(quote?.fee ?? "—")}
                </div>
            )}

            {/* Bridge */}
            <button
                onClick={() => bridge({ amount, fromChain, toChain })}
                disabled={loading || isInvalid || !amount}
                className="w-full mt-4 p-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40"
            >
                {loading ? "Bridging..." : "Bridge USDC"}
            </button>

            {/* Result */}
            {result && (
                <div className="text-xs mt-3 opacity-60 break-all">
                    TX: {result?.hash || JSON.stringify(result)}
                </div>
            )}
        </div>
    );
}