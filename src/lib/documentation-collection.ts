import { defineDocs } from "fumadocs-mdx/macro";

// eslint-disable-next-line import/prefer-default-export -- the collection is shared by the server source and the client renderer
export const documentationCollection = defineDocs({
    dir: "src/content/docs",
    docs: {
        lastModified: true,
    },
});
