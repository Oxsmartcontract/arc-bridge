"use client";

import * as arc from "@/lib/arc";

export default function TestBridge() {
    const test = async () => {
        console.log(arc);
    };

    return (
        <div className="p-10">
            <button onClick={test}>
                Test BridgeKit
            </button>
        </div>
    );
}