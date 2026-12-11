import { createServerFn } from "@tanstack/react-start";

import prebuiltStats from "@/data/stats.json";

interface MonthlyDataPoint {
    downloads: number;
    month: string;
}

interface DownloadStats {
    contributors: number;
    monthlyChart: Record<string, MonthlyDataPoint[]>;
    stars: number;
    totalDownloads: Record<string, number>;
    weeklyDownloads: Record<string, number>;
}

const stats = prebuiltStats as DownloadStats;

export const getStats = createServerFn({
    method: "GET",
}).handler((): DownloadStats => {
    return {
        contributors: stats.contributors,
        monthlyChart: stats.monthlyChart,
        stars: stats.stars,
        totalDownloads: stats.totalDownloads,
        weeklyDownloads: stats.weeklyDownloads,
    };
});

export type { DownloadStats, MonthlyDataPoint };
