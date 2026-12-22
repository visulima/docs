import { remarkImage } from "fumadocs-core/mdx-plugins";
import { defineConfig } from "fumadocs-mdx/config";

export default defineConfig({
    // No `rehypeCodeOptions`: passing `langAlias` makes fumadocs build a private Shiki
    // highlighter per MDX file instead of reusing the shared one, and those copies start
    // empty, so a fence whose grammar has not been lazy-loaded yet fails the build with
    // "Language `ts` not found". Tera has no Shiki grammar of its own — its fences are
    // tagged `jinja`, which Shiki bundles and lazy-loads like every other language.
    mdxOptions: {
        remarkPlugins: [remarkImage],
    },
});
