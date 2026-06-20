export function FaucetBanner() {
    return (
        <div className="w-full mb-4 p-3 rounded-xl border bg-yellow-50 dark:bg-yellow-950 flex items-center justify-between">
            <p className="text-sm">
                Need test USDC? Get it from Circle Faucet
            </p>

            <a
                href="https://faucet.circle.com/"
                target="_blank"
                className="text-sm font-medium underline"
            >
                Open Faucet →
            </a>
        </div>
    );
}