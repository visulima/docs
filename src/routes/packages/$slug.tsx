import { createFileRoute, notFound } from "@tanstack/react-router";

import { getPackageBySlug } from "@/data/packages";
import { createSeoHead } from "@/lib/seo";
import PackageDetail from "@/pages/packages/detail";

// eslint-disable-next-line import/prefer-default-export -- TanStack Router file routes must export a named `Route`
export const Route = createFileRoute("/packages/$slug")({
    component: () => <PackageDetail />,
    loader: ({ params }) => {
        const pkg = getPackageBySlug(params.slug);

        if (!pkg) {
            // eslint-disable-next-line @typescript-eslint/only-throw-error -- TanStack Router control flow: notFound() returns a sentinel meant to be thrown
            throw notFound();
        }

        return { pkg };
    },
    head: ({ loaderData }) => {
        if (!loaderData?.pkg) {
            return {};
        }

        return {
            ...createSeoHead({
                description: loaderData.pkg.description,
                ogImage: `https://visulima.com/api/og?slug=${loaderData.pkg.slug}`,
                path: `/packages/${loaderData.pkg.slug}`,
                title: `${loaderData.pkg.name} - ${loaderData.pkg.category}`,
            }),
        };
    },
});
