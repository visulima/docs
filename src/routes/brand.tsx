import { createFileRoute } from "@tanstack/react-router";

import { createSeoHead } from "@/lib/seo";
import Brand from "@/pages/brand";

// eslint-disable-next-line import/prefer-default-export -- TanStack Router file routes must export a named `Route`
export const Route = createFileRoute("/brand")({
    component: () => <Brand />,
    head: () => {
        return {
            ...createSeoHead({
                description: "Visulima brand assets, logos, and usage guidelines for press and media.",
                path: "/brand",
                title: "Brand Assets",
            }),
        };
    },
});
