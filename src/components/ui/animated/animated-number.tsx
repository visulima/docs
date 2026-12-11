"use client";

import type { FC } from "react";
import { useEffect, useRef, useState } from "react";

const AnimatedNumber: FC<{ className?: string; suffix?: string; value: number }> = ({ className, suffix = "", value }) => {
    const [current, setCurrent] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const animatedRef = useRef(false);
    const previousValue = useRef(value);

    // eslint-disable-next-line react-you-might-not-need-an-effect/no-reset-all-state-on-prop-change -- restarts the count-up animation in place; callers do not remount on value change
    useEffect(() => {
        if (previousValue.current !== value) {
            previousValue.current = value;
            animatedRef.current = false;
            // eslint-disable-next-line react-you-might-not-need-an-effect/no-external-store-subscription -- resets the count-up before the IntersectionObserver restarts it; not an external store
            setCurrent(0);
        }

        if (value === 0 || animatedRef.current) {
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting || animatedRef.current) {
                    return;
                }

                animatedRef.current = true;
                const duration = 2000;
                const startTime = performance.now();

                const animate = (now: number) => {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - (1 - progress) ** 3;

                    setCurrent(Math.floor(eased * value));

                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    }
                };

                requestAnimationFrame(animate);
                observer.disconnect();
            },
            { threshold: 0.3 },
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            observer.disconnect();
        };
    }, [value]);

    return (
        <span className={className} ref={ref}>
            {current.toLocaleString("en-US")}
            {suffix}
        </span>
    );
};

export default AnimatedNumber;
