"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  progress: number;
  currentIndex: number;
  totalWords: number;
  onSeek?: (index: number) => void;
}

export function ProgressBar({
  progress,
  currentIndex,
  totalWords,
  onSeek,
}: ProgressBarProps) {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onSeek || totalWords === 0) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newIndex = Math.floor(percentage * totalWords);
    onSeek(newIndex);
  };

  return (
    <div className="space-y-1">
      <div
        className={cn(
          "h-2 bg-neutral-200 rounded-full overflow-hidden dark:bg-neutral-800",
          onSeek && totalWords > 0 && "cursor-pointer"
        )}
        onClick={handleClick}
      >
        <div
          className="h-full bg-neutral-900 dark:bg-neutral-100 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-neutral-500">
        <span>
          {currentIndex + 1} / {totalWords}
        </span>
        <span>{Math.round(progress)}%</span>
      </div>
    </div>
  );
}
