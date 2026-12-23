import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { createCompiler } from "@fumadocs/mdx-remote";
import { executeMdxSync } from "@fumadocs/mdx-remote/client";
import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { DocsBody } from "fumadocs-ui/layouts/docs/page";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { ReactElement } from "react";

import Section from "@/components/sections/section";
import SectionSeparator from "@/components/sections/section-separator";
import { createSeoHead } from "@/lib/seo";

import SupportSection from "../pages/home/sections/support";

const compiler = createCompiler({
    development: false,
});

const loader = createServerFn({
    method: "GET",
}).handler(async () => {
    const filePath = resolve("src/content/code-of-conduct.md");
    const source = readFileSync(filePath, "utf8");

    const result = await compiler.compile({ source });

    return {
        compiled: result.compiled,
    };
});

const routeApi = getRouteApi("/code-of-conduct");

const RouteComponent = (): ReactElement => {
    const { compiled } = routeApi.useLoaderData();
    const { default: MdxContent } = executeMdxSync(compiled);

    return (
        <>
            <DocsBody className="bg-coal">
                <Section classes={{ root: "", childrenWrapper: "sm:grid-cols-1 lg:grid-cols-1" }} gridLength={1} mode="dark">
                    <MdxContent components={defaultMdxComponents} />
                </Section>
            </DocsBody>
            <div className="relative">
                <SectionSeparator bgColor="bg-ivory" fillColor="fill-ivory" position="top" />
                <SupportSection />
            </div>
        </>
    );
};

// eslint-disable-next-line import/prefer-default-export -- TanStack Router file routes must export a named `Route`
export const Route = createFileRoute("/code-of-conduct")({
    component: RouteComponent,
    loader: () => loader(),
    head: () => {
        return {
            ...createSeoHead({
                description:
                    "Visulima community code of conduct based on the Contributor Covenant, outlining our standards for an inclusive and welcoming environment.",
                path: "/code-of-conduct",
                title: "Code of Conduct",
            }),
        };
    },
});
