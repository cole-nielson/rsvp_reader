"use client";

import { Slider } from "@/components/ui/slider";
import { Gauge } from "lucide-react";

interface SpeedControlProps {
  wpm: number;
  onChange: (wpm: number) => void;
  disabled?: boolean;
}

export function SpeedControl({ wpm, onChange, disabled }: SpeedControlProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium flex items-center gap-2">
          <Gauge className="h-4 w-4" />
          Speed
        </label>
        <span className="text-sm font-mono text-neutral-600 dark:text-neutral-400">
          {wpm} WPM
        </span>
      </div>
      <Slider
        value={wpm}
        min={50}
        max={1000}
        step={10}
        onChange={onChange}
        disabled={disabled}
      />
      <div className="flex justify-between text-xs text-neutral-500">
        <span>50</span>
        <span>1000</span>
      </div>
    </div>
  );
}
