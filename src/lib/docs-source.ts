/* eslint-disable unicorn/name-replacements -- file name is imported across the app (and mirrors fumadocs' "docs" collection); renaming is out of scope */
import { loader } from "fumadocs-core/source";
// eslint-disable-next-line import/no-namespace -- icons are looked up by name at runtime, so the whole lucide-static namespace is needed
import * as icons from "lucide-static";

import { documentationCollection } from "./documentation-collection";

const iconMap = new Map<string, string>(Object.entries(icons));

// eslint-disable-next-line import/prefer-default-export -- named `source` export is the fumadocs convention consumed across the app
export const source = loader({
    baseUrl: "/docs",
    icon(icon) {
        return icon ? iconMap.get(icon) : undefined;
    },
    source: documentationCollection.toFumadocsSource(),
});
