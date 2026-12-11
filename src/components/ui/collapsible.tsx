import { Collapsible as CollapsiblePrimitive } from "radix-ui";
import type { ComponentProps, JSX } from "react";

const Collapsible = ({ ...properties }: ComponentProps<typeof CollapsiblePrimitive.Root>): JSX.Element => (
    <CollapsiblePrimitive.Root data-slot="collapsible" {...properties} />
);

const CollapsibleTrigger = ({ ...properties }: ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>): JSX.Element => (
    <CollapsiblePrimitive.CollapsibleTrigger data-slot="collapsible-trigger" {...properties} />
);

const CollapsibleContent = ({ ...properties }: ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>): JSX.Element => (
    <CollapsiblePrimitive.CollapsibleContent data-slot="collapsible-content" {...properties} />
);

export { Collapsible, CollapsibleContent, CollapsibleTrigger };
