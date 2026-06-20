import { CHAINS } from "./chains";

export const ROUTES = [
    // Arc → others
    { from: CHAINS.ARC, to: CHAINS.ETH_SEPOLIA },
    { from: CHAINS.ARC, to: CHAINS.BASE_SEPOLIA },

    // others → Arc
    { from: CHAINS.ETH_SEPOLIA, to: CHAINS.ARC },
    { from: CHAINS.BASE_SEPOLIA, to: CHAINS.ARC },
] as const;