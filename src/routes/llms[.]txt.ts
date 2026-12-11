import { createFileRoute } from "@tanstack/react-router";
import { llms } from "fumadocs-core/source";

import { source } from "@/lib/docs-source";

// eslint-disable-next-line import/prefer-default-export -- TanStack Router file routes must export a named `Route`
export const Route = createFileRoute("/llms.txt")({
    server: {
        handlers: {
            GET() {
                return new Response(llms(source).index());
            },
        },
    },
});
