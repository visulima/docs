import { createFileRoute } from "@tanstack/react-router";

import { source } from "@/lib/docs-source";
import getLLMText from "@/lib/get-llm-text";

// eslint-disable-next-line import/prefer-default-export -- TanStack Router file routes must export a named `Route`
export const Route = createFileRoute("/llms-full.txt")({
    server: {
        handlers: {
            async GET() {
                const scan = source.getPages().map((page) => getLLMText(page));
                const scanned = await Promise.all(scan);

                return new Response(scanned.join("\n\n"));
            },
        },
    },
});
