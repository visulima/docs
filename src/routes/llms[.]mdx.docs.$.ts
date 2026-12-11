/* eslint-disable unicorn/name-replacements -- TanStack Router derives the `/llms.mdx/docs/$` URL from this file name */
import { createFileRoute, notFound } from "@tanstack/react-router";

import { source } from "@/lib/docs-source";
import getLLMText from "@/lib/get-llm-text";

// eslint-disable-next-line import/prefer-default-export -- TanStack Router file routes must export a named `Route`
export const Route = createFileRoute("/llms.mdx/docs/$")({
    server: {
        handlers: {
            async GET({ params }) {
                // eslint-disable-next-line no-underscore-dangle -- `_splat` is the param name TanStack Router assigns to the `$` catch-all segment
                const slugs = params._splat?.split("/") ?? [];
                const page = source.getPage(slugs);

                if (!page) {
                    // eslint-disable-next-line @typescript-eslint/only-throw-error -- TanStack Router control flow: notFound() returns a sentinel meant to be thrown
                    throw notFound();
                }

                return new Response(await getLLMText(page), {
                    headers: {
                        "Content-Type": "text/markdown",
                    },
                });
            },
        },
    },
});
