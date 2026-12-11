"use client";

import type { FC } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface FlickeringGridProperties {
    className?: string;
    color?: string;
    flickerChance?: number;
    gridGap?: number;
    height?: number;
    maxOpacity?: number;
    squareSize?: number;
    width?: number;
}

const FlickeringGrid: FC<FlickeringGridProperties> = ({
    className,
    color = "rgb(0, 0, 0)",
    flickerChance = 0.3,
    gridGap = 6,
    height,
    maxOpacity = 0.3,
    squareSize = 4,
    width,
}) => {
    const canvasReference = useRef<HTMLCanvasElement>(null);
    const [isInView, setIsInView] = useState(false);

    const memoizedColor = useMemo(() => {
        const toRGBA = (cssColor: string) => {
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition, sonarjs/different-types-comparison -- SSR guard: window is undefined on the server despite DOM typings
            if (globalThis.window === undefined) {
                return `rgba(0, 0, 0,`;
            }

            const canvas = document.createElement("canvas");

            canvas.width = 1;
            canvas.height = 1;

            const context = canvas.getContext("2d");

            if (!context) {
                return "rgba(255, 0, 0,";
            }

            context.fillStyle = cssColor;
            context.fillRect(0, 0, 1, 1);

            const [r, g, b] = context.getImageData(0, 0, 1, 1).data;

            return `rgba(${String(r)}, ${String(g)}, ${String(b)},`;
        };

        return toRGBA(color);
    }, [color]);

    const setupCanvas = useCallback(
        (canvas: HTMLCanvasElement) => {
            // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing -- a 0 size must keep falling back, as before
            const canvasWidth = width || canvas.clientWidth;
            // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing -- a 0 size must keep falling back, as before
            const canvasHeight = height || canvas.clientHeight;
            const dpr = window.devicePixelRatio || 1;

            /* eslint-disable no-param-reassign -- sizing the passed-in canvas element is the purpose of this helper */
            canvas.width = canvasWidth * dpr;
            canvas.height = canvasHeight * dpr;
            canvas.style.width = `${String(canvasWidth)}px`;
            canvas.style.height = `${String(canvasHeight)}px`;
            /* eslint-enable no-param-reassign */

            const cols = Math.floor(canvasWidth / (squareSize + gridGap));
            const rows = Math.floor(canvasHeight / (squareSize + gridGap));

            const squares = new Float32Array(cols * rows);

            for (let index = 0; index < squares.length; index += 1) {
                // eslint-disable-next-line sonarjs/pseudo-random -- visual flicker effect, not security-sensitive
                squares[index] = Math.random() * maxOpacity;
            }

            return {
                cols,
                dpr,
                height: canvasHeight,
                rows,
                squares,
                width: canvasWidth,
            };
        },
        [squareSize, gridGap, width, height, maxOpacity],
    );

    const updateSquares = useCallback(
        (squares: Float32Array, deltaTime: number) => {
            /* eslint-disable sonarjs/pseudo-random, no-param-reassign -- visual flicker effect that mutates the shared opacity buffer in place */
            for (let index = 0; index < squares.length; index += 1) {
                if (Math.random() < flickerChance * deltaTime) {
                    squares[index] = Math.random() * maxOpacity;
                }
            }
            /* eslint-enable sonarjs/pseudo-random, no-param-reassign */
        },
        [flickerChance, maxOpacity],
    );

    const drawGrid = useCallback(
        (context: CanvasRenderingContext2D, canvasWidth: number, canvasHeight: number, cols: number, rows: number, squares: Float32Array, dpr: number) => {
            context.clearRect(0, 0, canvasWidth, canvasHeight);
            context.fillStyle = "transparent";
            context.fillRect(0, 0, canvasWidth, canvasHeight);

            for (let index = 0; index < cols; index += 1) {
                for (let rowIndex = 0; rowIndex < rows; rowIndex += 1) {
                    const opacity = squares[index * rows + rowIndex];

                    context.fillStyle = `${memoizedColor}${String(opacity)})`;
                    context.fillRect(index * (squareSize + gridGap) * dpr, rowIndex * (squareSize + gridGap) * dpr, squareSize * dpr, squareSize * dpr);
                }
            }
        },
        [memoizedColor, squareSize, gridGap],
    );

    useEffect(() => {
        const canvas = canvasReference.current;

        if (!canvas) {
            return undefined;
        }

        const context = canvas.getContext("2d");

        if (!context) {
            return undefined;
        }

        let animationFrameId: number;
        let { cols, dpr, height: canvasHeight, rows, squares, width: canvasWidth } = setupCanvas(canvas);

        let lastTime = 0;

        const animate = (time: number) => {
            if (!isInView) {
                return;
            }

            const deltaTime = (time - lastTime) / 1000;

            lastTime = time;

            updateSquares(squares, deltaTime);
            drawGrid(context, canvasWidth * dpr, canvasHeight * dpr, cols, rows, squares, dpr);
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleResize = () => {
            ({ cols, dpr, height: canvasHeight, rows, squares, width: canvasWidth } = setupCanvas(canvas));
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold: 0 },
        );

        observer.observe(canvas);

        window.addEventListener("resize", handleResize);

        if (isInView) {
            animationFrameId = requestAnimationFrame(animate);
        }

        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
            observer.disconnect();
        };
    }, [setupCanvas, updateSquares, drawGrid, width, height, isInView]);

    return (
        <canvas
            className={`pointer-events-none size-full ${String(className)}`}
            height={height}
            ref={canvasReference}
            style={{
                // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing -- a 0 size must keep falling back, as before
                height: height || "100%",
                // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing -- a 0 size must keep falling back, as before
                width: width || "100%",
            }}
            width={width}
        />
    );
};

export default FlickeringGrid;
