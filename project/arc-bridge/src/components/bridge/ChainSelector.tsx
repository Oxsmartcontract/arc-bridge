"use client";

import * as Select from "@radix-ui/react-select";
import Image from "next/image";

export function ChainSelector({
    value,
    onChange,
    chains,
}: any) {
    return (
        <Select.Root value={value} onValueChange={onChange}>
            <Select.Trigger className="w-full p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between">
                <Select.Value />
            </Select.Trigger>

            <Select.Content className="bg-zinc-900 border border-white/10 rounded-xl overflow-hidden">
                {chains.map((c: any) => (
                    <Select.Item
                        key={c.id}
                        value={c.id}
                        className="flex items-center gap-2 p-3 hover:bg-white/10 cursor-pointer"
                    >
                        <Image
                            src={c.logo}
                            alt={c.name}
                            width={20}
                            height={20}
                            className="rounded-full"
                        />
                        <Select.ItemText>{c.name}</Select.ItemText>
                    </Select.Item>
                ))}
            </Select.Content>
        </Select.Root>
    );
}