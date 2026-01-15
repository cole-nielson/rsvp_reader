"use client";

import { Button } from "@/components/ui/button";
import { PlaybackState } from "@/types";
import { Play, Pause, Square, SkipBack, SkipForward } from "lucide-react";

interface PlaybackControlsProps {
  playbackState: PlaybackState;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onSkipForward: () => void;
  onSkipBackward: () => void;
  disabled?: boolean;
}

export function PlaybackControls({
  playbackState,
  onPlay,
  onPause,
  onStop,
  onSkipForward,
  onSkipBackward,
  disabled,
}: PlaybackControlsProps) {
  const isPlaying = playbackState === "playing";

  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        variant="outline"
        size="icon"
        onClick={onSkipBackward}
        disabled={disabled}
        title="Skip backward (Left arrow)"
      >
        <SkipBack className="h-4 w-4" />
      </Button>

      {isPlaying ? (
        <Button
          size="lg"
          onClick={onPause}
          disabled={disabled}
          title="Pause (Space)"
        >
          <Pause className="h-5 w-5" />
        </Button>
      ) : (
        <Button
          size="lg"
          onClick={onPlay}
          disabled={disabled}
          title="Play (Space)"
        >
          <Play className="h-5 w-5" />
        </Button>
      )}

      <Button
        variant="outline"
        size="icon"
        onClick={onStop}
        disabled={disabled}
        title="Stop"
      >
        <Square className="h-4 w-4" />
      </Button>

      <Button
        variant="outline"
        size="icon"
        onClick={onSkipForward}
        disabled={disabled}
        title="Skip forward (Right arrow)"
      >
        <SkipForward className="h-4 w-4" />
      </Button>
    </div>
  );
}
