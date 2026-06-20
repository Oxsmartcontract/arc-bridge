"use client";

import { useEffect } from "react";
import { useSwitchChain } from "wagmi";
import { Blockchain } from "@circle-fin/app-kit";

export function NetworkGuard() {
    const { switchChain } = useSwitchChain();

    useEffect(() => {
        // ⚠️ فقط UX hint — نه enforcement واقعی
        switchChain?.({ chainId: 1 }); // Ethereum as default wallet view
    }, [switchChain]);

    return null;
}