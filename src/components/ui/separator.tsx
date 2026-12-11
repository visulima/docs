"use client";

import { Separator as SeparatorPrimitive } from "radix-ui";
import type { ComponentProps, JSX } from "react";

import { cn } from "@/lib/utils";

const Separator = ({
    className,
    decorative = true,
    orientation = "horizontal",
    ...properties
}: ComponentProps<typeof SeparatorPrimitive.Root>): JSX.Element => (
    <SeparatorPrimitive.Root
        className={cn(
            "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
            className,
        )}
        data-slot="separator"
        decorative={decorative}
        orientation={orientation}
        {...properties}
    />
);

// eslint-disable-next-line import/prefer-default-export -- shadcn/ui convention: components are consumed as named exports
export { Separator };
