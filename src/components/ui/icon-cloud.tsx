"use client";

import type { JSX, MouseEvent as ReactMouseEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import type { ICloud, SimpleIcon } from "react-icon-cloud";
import { Cloud, fetchSimpleIcons, renderSimpleIcon } from "react-icon-cloud";

const cloudProps: Omit<ICloud, "children"> = {
    containerProps: {
        style: {
            alignItems: "center",
            display: "flex",
            justifyContent: "center",
            paddingTop: 40,
            width: "100%",
        },
    },
    options: {
        activeCursor: "default",
        clickToFront: 500,
        depth: 1,
        imageScale: 2,
        initial: [0.1, -0.1],
        maxSpeed: 0.04,
        minSpeed: 0.02,
        outlineColour: "#0000",
        reverse: true,
        tooltip: "native",
        tooltipDelay: 0,
        wheelZoom: false,
    },
};

const renderCustomIcon = (icon: SimpleIcon, theme: string): JSX.Element => {
    const bgHex = theme === "light" ? "#f3f2ef" : "#080510";
    const fallbackHex = theme === "light" ? "#6e6e73" : "#ffffff";
    const minContrastRatio = theme === "dark" ? 2 : 1.2;

    return renderSimpleIcon({
        aProps: {
            href: undefined,
            onClick: (event: ReactMouseEvent<HTMLAnchorElement>) => {
                event.preventDefault();
            },
            rel: undefined,
            target: undefined,
        },
        bgHex,
        fallbackHex,
        icon,
        minContrastRatio,
        size: 42,
    });
};

type DynamicCloudProps = {
    iconSlugs: string[];
    mode?: "light" | "dark";
};

type IconData = Awaited<ReturnType<typeof fetchSimpleIcons>>;

const IconCloud = ({ iconSlugs, mode = "light" }: DynamicCloudProps): JSX.Element => {
    const [data, setData] = useState<IconData | null>(null);

    useEffect(() => {
        const loadIcons = async (): Promise<void> => {
            setData(await fetchSimpleIcons({ slugs: iconSlugs }));
        };

        // eslint-disable-next-line no-void -- fire-and-forget from an effect/handler; awaiting is not possible here and .catch/.then are rejected by unicorn/prefer-await
        void loadIcons();
    }, [iconSlugs]);

    const renderedIcons = useMemo(() => {
        if (!data) {
            return null;
        }

        return Object.values(data.simpleIcons).map((icon) => renderCustomIcon(icon, mode));
    }, [data, mode]);

    return (
        <Cloud {...cloudProps}>
            <>{renderedIcons}</>
        </Cloud>
    );
};

export type { DynamicCloudProps };
export { cloudProps, IconCloud, renderCustomIcon };
