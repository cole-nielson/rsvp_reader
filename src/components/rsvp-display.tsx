"use client";

import { splitWordByORP } from "@/lib/orp";
import { cn } from "@/lib/utils";

interface RSVPDisplayProps {
  word: string;
  fontSize: number;
  isPlaying: boolean;
}

export function RSVPDisplay({ word, fontSize, isPlaying }: RSVPDisplayProps) {
  const { before, orp, after } = splitWordByORP(word);

  return (
    <div className="flex items-center justify-center min-h-[200px] relative">
      {/* Center guide line */}
      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-neutral-200 dark:bg-neutral-800" />
      
      {/* Focus point indicator */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-neutral-300 dark:border-t-neutral-700" />
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-neutral-300 dark:border-b-neutral-700" />

      {/* Word display */}
      <div
        className={cn(
          "font-mono tracking-wider select-none transition-opacity duration-100",
          !word && "opacity-30"
        )}
        style={{ fontSize: `${fontSize}px` }}
      >
        {word ? (
          <>
            {/* Before ORP - right aligned to center */}
            <span className="text-neutral-900 dark:text-neutral-100">
              {before}
            </span>
            {/* ORP character - highlighted in red, positioned at center */}
            <span className="text-red-500 font-bold">
              {orp}
            </span>
            {/* After ORP */}
            <span className="text-neutral-900 dark:text-neutral-100">
              {after}
            </span>
          </>
        ) : (
          <span className="text-neutral-400 dark:text-neutral-600">
            {isPlaying ? "..." : "Ready"}
          </span>
        )}
      </div>
    </div>
  );
}
