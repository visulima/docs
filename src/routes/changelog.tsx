import { createFileRoute } from "@tanstack/react-router";

import { createSeoHead } from "@/lib/seo";
import Changelog from "@/pages/changelog";

// eslint-disable-next-line import/prefer-default-export -- TanStack Router file routes must export a named `Route`
export const Route = createFileRoute("/changelog")({
    component: () => <Changelog data={[]} />,
    head: () => {
        return {
            ...createSeoHead({
                description: "View the latest changes, updates, and release notes for Visulima packages.",
                path: "/changelog",
                title: "Changelog",
            }),
        };
    },
});
