import type { CSSProperties, FC, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface AnimatedShinyTextProperties {
    children: ReactNode;
    className?: string;
    shimmerWidth?: number;
}

type CSSVariables = CSSProperties & Record<`--${string}`, string>;

const AnimatedShinyText: FC<AnimatedShinyTextProperties> = ({ children, className, shimmerWidth = 100 }) => {
    const style: CSSVariables = {
        "--shiny-width": `${String(shimmerWidth)}px`,
    };

    return (
        <p
            className={cn(
                "mx-auto max-w-md text-neutral-600/70 dark:text-neutral-400/70",

                // Shine effect
                "animate-shiny-text [background-size:var(--shiny-width)_100%] bg-clip-text [background-position:0_0] bg-no-repeat",

                // Shine gradient
                "bg-linear-to-r from-transparent via-black/80 via-50% to-transparent dark:via-white/80",

                className,
            )}
            style={style}
        >
            {children}
        </p>
    );
};

export default AnimatedShinyText;
