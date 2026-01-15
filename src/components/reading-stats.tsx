"use client";

import { Clock, Hash } from "lucide-react";

interface ReadingStatsProps {
  wordCount: number;
  estimatedTime: number; // in seconds
}

function formatTime(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (remainingSeconds === 0) {
    return `${minutes}m`;
  }
  return `${minutes}m ${remainingSeconds}s`;
}

export function ReadingStats({ wordCount, estimatedTime }: ReadingStatsProps) {
  return (
    <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
      <div className="flex items-center gap-1">
        <Hash className="h-4 w-4" />
        <span>{wordCount.toLocaleString()} words</span>
      </div>
      <div className="flex items-center gap-1">
        <Clock className="h-4 w-4" />
        <span>{formatTime(estimatedTime)}</span>
      </div>
    </div>
  );
}
