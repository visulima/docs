import type { FC, ReactNode } from "react";
import { useEffect, useLayoutEffect, useState } from "react";

const screens = {
    "2xl": "1536px",
    lg: "1024px",
    md: "768px",
    sm: "640px",
    xl: "1280px",
};

// eslint-disable-next-line no-secrets/no-secrets -- commit hash in a source URL, not a secret
// https://github.com/pmndrs/zustand/blob/833f57ed131e94f3ed48627d4cfbf09cb9c7df03/src/react.ts#L20-L23
// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition, sonarjs/different-types-comparison, n/no-unsupported-features/node-builtins -- SSR detection: window/navigator are undefined on the server despite DOM typings
const isSSR = globalThis.window === undefined || !globalThis.navigator || /ServerSideRendering/.test(navigator.userAgent);

const isBrowser = !isSSR;

const useIsomorphicEffect = isBrowser ? useLayoutEffect : useEffect;

const useIsBreakpoint = (breakpoint: keyof typeof screens, isMatchByDefault = false): boolean => {
    const [match, setMatch] = useState(() => isMatchByDefault);

    useIsomorphicEffect(() => {
        if (!(isBrowser && "matchMedia" in globalThis)) {
            return undefined;
        }

        const value = screens[breakpoint];
        const query = matchMedia(`(min-width: ${value})`);

        const listener = (event: MediaQueryListEvent): void => {
            setMatch(event.matches);
        };

        // eslint-disable-next-line react-x/set-state-in-effect -- sync with the live media query after mount; initial state must match SSR default
        setMatch(query.matches);

        query.addEventListener("change", listener);

        return () => {
            query.removeEventListener("change", listener);
        };
    }, [breakpoint, isMatchByDefault]);

    return match;
};

const Breakpoint: FC<{ breakpoint: "sm" | "md" | "lg" | "xl" | "2xl"; desktop: ReactNode; mobile: ReactNode }> = ({ breakpoint, desktop, mobile }) => {
    const isShow = useIsBreakpoint(breakpoint);

    if (isShow) {
        return desktop;
    }

    return mobile;
};

export default Breakpoint;
