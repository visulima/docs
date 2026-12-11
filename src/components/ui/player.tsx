/* eslint-disable sonarjs/deprecation -- Vidstack MediaPlayer is deprecated upstream in favour of Video.js 10, which is not a drop-in replacement */
import "@vidstack/react/player/styles/base.css";

import { Controls, Gesture, MediaPlayer, MediaProvider, Poster } from "@vidstack/react";
import type { FC } from "react";

const Player: FC<{ posterSrc?: string; src: string; title: string }> = ({ posterSrc, src, title }) => (
    <MediaPlayer
        className="ring-media-focus aspect-video w-full overflow-hidden rounded-md bg-slate-900 font-sans text-white data-focus:ring-4"
        crossOrigin
        playsInline
        src={src}
        title={title}
    >
        <MediaProvider>
            {posterSrc && (
                <Poster
                    alt={title}
                    className="absolute inset-0 block h-full w-full rounded-md object-cover opacity-0 transition-opacity data-visible:opacity-100"
                    src={posterSrc}
                />
            )}

            <Gesture />
            <Controls.Root className="media-controls:opacity-100 absolute inset-0 z-10 flex h-full w-full flex-col bg-linear-to-t from-black/10 to-transparent opacity-0 transition-opacity">
                <div className="flex-1" />
            </Controls.Root>
        </MediaProvider>
    </MediaPlayer>
);

export default Player;
