import { Popover as PopoverPrimitive } from "radix-ui";
import type { ComponentProps, JSX } from "react";

import { cn } from "@/lib/utils";

const Popover = ({ ...properties }: ComponentProps<typeof PopoverPrimitive.Root>): JSX.Element => <PopoverPrimitive.Root data-slot="popover" {...properties} />;

const PopoverTrigger = ({ ...properties }: ComponentProps<typeof PopoverPrimitive.Trigger>): JSX.Element => (
    <PopoverPrimitive.Trigger data-slot="popover-trigger" {...properties} />
);

const PopoverContent = ({ align = "center", className, sideOffset = 4, ...properties }: ComponentProps<typeof PopoverPrimitive.Content>): JSX.Element => (
    <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
            align={align}
            className={cn(
                "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden",
                className,
            )}
            data-slot="popover-content"
            sideOffset={sideOffset}
            {...properties}
        />
    </PopoverPrimitive.Portal>
);

const PopoverAnchor = ({ ...properties }: ComponentProps<typeof PopoverPrimitive.Anchor>): JSX.Element => (
    <PopoverPrimitive.Anchor data-slot="popover-anchor" {...properties} />
);

export { Popover, PopoverAnchor, PopoverContent, PopoverTrigger };
