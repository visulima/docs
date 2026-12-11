import { CheckIcon, ChevronRightIcon, DotFilledIcon } from "@radix-ui/react-icons";
import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import type { ComponentPropsWithoutRef, ComponentRef, HTMLAttributes, JSX, RefObject } from "react";

import { cn } from "@/lib/utils";

const ContextMenu = ContextMenuPrimitive.Root;

const ContextMenuTrigger = ContextMenuPrimitive.Trigger;

const ContextMenuGroup = ContextMenuPrimitive.Group;

const ContextMenuPortal = ContextMenuPrimitive.Portal;

const ContextMenuSub = ContextMenuPrimitive.Sub;

const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;

const ContextMenuSubTrigger = ({
    children,
    className,
    inset,
    ref,
    ...properties
}: ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger> & {
    inset?: boolean;
} & { ref?: RefObject<ComponentRef<typeof ContextMenuPrimitive.SubTrigger> | null> }): JSX.Element => (
    <ContextMenuPrimitive.SubTrigger
        className={cn(
            "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none",
            inset && "pl-8",
            className,
        )}
        ref={ref}
        {...properties}
    >
        {children}
        <ChevronRightIcon className="ml-auto h-4 w-4" />
    </ContextMenuPrimitive.SubTrigger>
);

ContextMenuSubTrigger.displayName = ContextMenuPrimitive.SubTrigger.displayName;

const ContextMenuSubContent = ({
    className,
    ref,
    ...properties
}: ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent> & {
    ref?: RefObject<ComponentRef<typeof ContextMenuPrimitive.SubContent> | null>;
}): JSX.Element => (
    <ContextMenuPrimitive.SubContent
        className={cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-lg",
            className,
        )}
        ref={ref}
        {...properties}
    />
);

ContextMenuSubContent.displayName = ContextMenuPrimitive.SubContent.displayName;

const ContextMenuContent = ({
    className,
    ref,
    ...properties
}: ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content> & {
    ref?: RefObject<ComponentRef<typeof ContextMenuPrimitive.Content> | null>;
}): JSX.Element => (
    <ContextMenuPrimitive.Portal>
        <ContextMenuPrimitive.Content
            className={cn(
                "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-md",
                className,
            )}
            ref={ref}
            {...properties}
        />
    </ContextMenuPrimitive.Portal>
);

ContextMenuContent.displayName = ContextMenuPrimitive.Content.displayName;

const ContextMenuItem = ({
    className,
    inset,
    ref,
    ...properties
}: ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> & {
    inset?: boolean;
} & { ref?: RefObject<ComponentRef<typeof ContextMenuPrimitive.Item> | null> }): JSX.Element => (
    <ContextMenuPrimitive.Item
        className={cn(
            "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50",
            inset && "pl-8",
            className,
        )}
        ref={ref}
        {...properties}
    />
);

ContextMenuItem.displayName = ContextMenuPrimitive.Item.displayName;

const ContextMenuCheckboxItem = ({
    checked,
    children,
    className,
    ref,
    ...properties
}: ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem> & {
    ref?: RefObject<ComponentRef<typeof ContextMenuPrimitive.CheckboxItem> | null>;
}): JSX.Element => (
    <ContextMenuPrimitive.CheckboxItem
        checked={checked}
        className={cn(
            "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50",
            className,
        )}
        ref={ref}
        {...properties}
    >
        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
            <ContextMenuPrimitive.ItemIndicator>
                <CheckIcon className="h-4 w-4" />
            </ContextMenuPrimitive.ItemIndicator>
        </span>
        {children}
    </ContextMenuPrimitive.CheckboxItem>
);

ContextMenuCheckboxItem.displayName = ContextMenuPrimitive.CheckboxItem.displayName;

const ContextMenuRadioItem = ({
    children,
    className,
    ref,
    ...properties
}: ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem> & {
    ref?: RefObject<ComponentRef<typeof ContextMenuPrimitive.RadioItem> | null>;
}): JSX.Element => (
    <ContextMenuPrimitive.RadioItem
        className={cn(
            "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50",
            className,
        )}
        ref={ref}
        {...properties}
    >
        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
            <ContextMenuPrimitive.ItemIndicator>
                <DotFilledIcon className="h-4 w-4 fill-current" />
            </ContextMenuPrimitive.ItemIndicator>
        </span>
        {children}
    </ContextMenuPrimitive.RadioItem>
);

ContextMenuRadioItem.displayName = ContextMenuPrimitive.RadioItem.displayName;

const ContextMenuLabel = ({
    className,
    inset,
    ref,
    ...properties
}: ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label> & {
    inset?: boolean;
} & { ref?: RefObject<ComponentRef<typeof ContextMenuPrimitive.Label> | null> }): JSX.Element => (
    <ContextMenuPrimitive.Label className={cn("text-foreground px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)} ref={ref} {...properties} />
);

ContextMenuLabel.displayName = ContextMenuPrimitive.Label.displayName;

const ContextMenuSeparator = ({
    className,
    ref,
    ...properties
}: ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator> & {
    ref?: RefObject<ComponentRef<typeof ContextMenuPrimitive.Separator> | null>;
}): JSX.Element => <ContextMenuPrimitive.Separator className={cn("bg-border -mx-1 my-1 h-px", className)} ref={ref} {...properties} />;

ContextMenuSeparator.displayName = ContextMenuPrimitive.Separator.displayName;

const ContextMenuShortcut = ({ className, ...properties }: HTMLAttributes<HTMLSpanElement>): JSX.Element => (
    <span className={cn("text-muted-foreground ml-auto text-xs tracking-widest", className)} {...properties} />
);

ContextMenuShortcut.displayName = "ContextMenuShortcut";

export {
    ContextMenu,
    ContextMenuCheckboxItem,
    ContextMenuContent,
    ContextMenuGroup,
    ContextMenuItem,
    ContextMenuLabel,
    ContextMenuPortal,
    ContextMenuRadioGroup,
    ContextMenuRadioItem,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuTrigger,
};
