"use client";

import { ReactNode } from "react";

export function ArcProvider({
    children,
}: {
    children: ReactNode;
}) {
    return <>{children}</>;
}