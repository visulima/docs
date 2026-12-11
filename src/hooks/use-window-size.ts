import { useLayoutEffect, useState } from "react";

interface WindowSize {
    height: null | number;
    width: null | number;
}

const useWindowSize = (): WindowSize => {
    // eslint-disable-next-line unicorn/no-null -- consumers rely on null meaning "not measured yet"
    const [size, setSize] = useState<WindowSize>({ height: null, width: null });

    useLayoutEffect(() => {
        const handleResize = (): void => {
            setSize({
                height: window.innerHeight,
                width: window.innerWidth,
            });
        };

        handleResize();

        // eslint-disable-next-line unicorn/prefer-observer-apis -- tracks the viewport (innerWidth/innerHeight), which ResizeObserver cannot observe
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return size;
};

export default useWindowSize;
