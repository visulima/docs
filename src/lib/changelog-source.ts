import { readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";

// eslint-disable-next-line e18e/ban-dependencies -- swapping the glob library needs a dependency change; out of scope for a lint-only pass
import FastGlob from "fast-glob";
import type { MetaData, PageData, StaticSource, VirtualFile } from "fumadocs-core/source";
import { loader } from "fumadocs-core/source";
// eslint-disable-next-line e18e/ban-dependencies -- swapping the front-matter parser needs a dependency change; out of scope for a lint-only pass
import matter from "gray-matter";

interface SourceConfig {
    metaData: MetaData;
    pageData: PageData & {
        content: string;
    };
}

let files: [string, string][];

if (typeof import.meta.glob === "function") {
    files = Object.entries(
        import.meta.glob<true, "raw">("/src/content/changelogs/**/*", {
            eager: true,
            import: "default",
            query: "?raw",
        }),
    );
} else {
    files = FastGlob.sync("./src/content/changelogs/**/*").map((file) => [file, readFileSync(file).toString()]);
}

const virtualFiles: VirtualFile<SourceConfig>[] = files.flatMap(([file, content]): VirtualFile<SourceConfig>[] => {
    const extension = extname(file);
    const virtualPath = relative("src/content/changelogs", join(process.cwd(), file));

    if (extension === ".mdx" || extension === ".md") {
        const parsed = matter(content);

        return [
            {
                data: {
                    ...parsed.data,
                    content: parsed.content,
                },
                path: virtualPath,
                type: "page",
            },
        ];
    }

    if (extension === ".json") {
        return [
            {
                // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- meta.json files are trusted build-time content
                data: JSON.parse(content) as MetaData,
                path: virtualPath,
                type: "meta",
            },
        ];
    }

    return [];
});

// eslint-disable-next-line import/prefer-default-export -- named `source` export is the fumadocs convention consumed across the app
export const source = loader({
    baseUrl: "/changelogs",
    source: {
        files: virtualFiles,
    } satisfies StaticSource<SourceConfig>,
});
