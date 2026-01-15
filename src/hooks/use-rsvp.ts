"use client";

import { useState, useCallback, useEffect } from "react";
import { PlaybackState, RSVPSettings } from "@/types";
import { getPauseMultiplier } from "@/lib/orp";

const DEFAULT_SETTINGS: RSVPSettings = {
  wpm: 300,
  chunkSize: 1,
  fontSize: 48,
  theme: "light",
};

/**
 * Parse text into an array of words, handling multiple spaces and newlines
 */
function parseText(text: string, chunkSize: number): string[] {
  const words = text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);

  if (chunkSize === 1) {
    return words;
  }

  // Group words into chunks
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(" "));
  }
  return chunks;
}

export function useRSVP() {
  const [text, setText] = useState("");
  const [words, setWords] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playbackState, setPlaybackState] = useState<PlaybackState>("stopped");
  const [settings, setSettings] = useState<RSVPSettings>(DEFAULT_SETTINGS);

  // Calculate interval from WPM for a given word
  const getInterval = useCallback(
    (word: string) => {
      const baseInterval = 60000 / settings.wpm; // milliseconds per word
      const multiplier = getPauseMultiplier(word);
      return baseInterval * multiplier;
    },
    [settings.wpm]
  );

  // Main playback effect - handles all timer logic
  useEffect(() => {
    // Only run timer when playing
    if (playbackState !== "playing") {
      return;
    }

    // Check if we have words to display
    if (words.length === 0) {
      setPlaybackState("stopped");
      return;
    }

    // Check if we've reached the end
    if (currentIndex >= words.length) {
      setPlaybackState("stopped");
      setCurrentIndex(0);
      return;
    }

    const currentWord = words[currentIndex];
    const interval = getInterval(currentWord);

    // Schedule the next word
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= words.length) {
          // Will stop on next effect run
          setPlaybackState("stopped");
          return 0;
        }
        return next;
      });
    }, interval);

    // Cleanup: clear timer when dependencies change or component unmounts
    return () => clearTimeout(timer);
  }, [playbackState, currentIndex, words, getInterval]);

  // Load text and parse into words
  const loadText = useCallback(
    (newText: string) => {
      setText(newText);
      const parsed = parseText(newText, settings.chunkSize);
      setWords(parsed);
      setCurrentIndex(0);
      setPlaybackState("stopped");
    },
    [settings.chunkSize]
  );

  // Play - simply set state, effect handles the rest
  const play = useCallback(() => {
    if (words.length === 0) return;
    setPlaybackState("playing");
  }, [words.length]);

  // Pause - simply set state, effect cleanup handles timer
  const pause = useCallback(() => {
    setPlaybackState("paused");
  }, []);

  // Stop - reset to beginning
  const stop = useCallback(() => {
    setPlaybackState("stopped");
    setCurrentIndex(0);
  }, []);

  // Toggle play/pause
  const togglePlayPause = useCallback(() => {
    setPlaybackState((prev) => {
      if (prev === "playing") {
        return "paused";
      }
      // Can play from paused or stopped
      if (words.length > 0) {
        return "playing";
      }
      return prev;
    });
  }, [words.length]);

  // Skip forward/backward
  const skipForward = useCallback(
    (count: number = 1) => {
      setCurrentIndex((prev) => Math.min(prev + count, words.length - 1));
    },
    [words.length]
  );

  const skipBackward = useCallback((count: number = 1) => {
    setCurrentIndex((prev) => Math.max(prev - count, 0));
  }, []);

  // Jump to specific position
  const jumpTo = useCallback(
    (index: number) => {
      setCurrentIndex(Math.max(0, Math.min(index, words.length - 1)));
    },
    [words.length]
  );

  // Update settings
  const updateSettings = useCallback(
    (newSettings: Partial<RSVPSettings>) => {
      setSettings((prev) => {
        const updated = { ...prev, ...newSettings };

        // If chunk size changed, re-parse the text
        if (newSettings.chunkSize && newSettings.chunkSize !== prev.chunkSize) {
          const parsed = parseText(text, newSettings.chunkSize);
          setWords(parsed);
          // Adjust current index proportionally
          setCurrentIndex((prevIndex) => {
            const ratio = prevIndex / Math.max(words.length, 1);
            return Math.floor(ratio * parsed.length);
          });
        }

        return updated;
      });
    },
    [text, words.length]
  );

  return {
    // State
    text,
    words,
    currentIndex,
    currentWord: words[currentIndex] || "",
    playbackState,
    settings,
    progress: words.length > 0 ? (currentIndex / words.length) * 100 : 0,

    // Actions
    loadText,
    play,
    pause,
    stop,
    togglePlayPause,
    skipForward,
    skipBackward,
    jumpTo,
    updateSettings,

    // Computed
    wordCount: words.length,
    estimatedTime: words.length > 0 ? Math.ceil((words.length / settings.wpm) * 60) : 0,
  };
}
