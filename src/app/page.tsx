"use client";

import { useEffect, useCallback } from "react";
import { useRSVP } from "@/hooks/use-rsvp";
import { TextInput } from "@/components/text-input";
import { RSVPDisplay } from "@/components/rsvp-display";
import { PlaybackControls } from "@/components/playback-controls";
import { SpeedControl } from "@/components/speed-control";
import { ProgressBar } from "@/components/progress-bar";
import { SettingsPanel } from "@/components/settings-panel";
import { ReadingStats } from "@/components/reading-stats";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function Home() {
  const {
    words,
    currentIndex,
    currentWord,
    playbackState,
    settings,
    progress,
    wordCount,
    estimatedTime,
    loadText,
    play,
    pause,
    stop,
    togglePlayPause,
    skipForward,
    skipBackward,
    jumpTo,
    updateSettings,
  } = useRSVP();

  const hasText = words.length > 0;
  const isPlaying = playbackState === "playing";

  // Handle theme toggle
  const handleThemeToggle = useCallback(() => {
    const newTheme = settings.theme === "light" ? "dark" : "light";
    updateSettings({ theme: newTheme });
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  }, [settings.theme, updateSettings]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in textarea
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) {
        return;
      }

      switch (e.code) {
        case "Space":
          e.preventDefault();
          if (hasText) {
            togglePlayPause();
          }
          break;
        case "ArrowLeft":
          e.preventDefault();
          skipBackward(e.shiftKey ? 10 : 1);
          break;
        case "ArrowRight":
          e.preventDefault();
          skipForward(e.shiftKey ? 10 : 1);
          break;
        case "Escape":
          e.preventDefault();
          stop();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasText, togglePlayPause, skipForward, skipBackward, stop]);

  // Initialize theme from system preference
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (prefersDark) {
      updateSettings({ theme: "dark" });
      document.documentElement.classList.add("dark");
    }
  }, []);

  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-neutral-900 transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 flex items-center justify-center gap-3">
            <BookOpen className="h-8 w-8" />
            RSVP Speed Reader
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-2">
            Read faster with Rapid Serial Visual Presentation
          </p>
        </header>

        <div className="space-y-6">
          {/* Text Input Section */}
          <TextInput onTextLoad={loadText} disabled={isPlaying} />

          {/* Reader Display */}
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              {/* Stats bar */}
              {hasText && (
                <div className="px-6 py-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900">
                  <ReadingStats wordCount={wordCount} estimatedTime={estimatedTime} />
                </div>
              )}

              {/* RSVP Display */}
              <div className="px-6 py-8 bg-white dark:bg-neutral-950">
                <RSVPDisplay
                  word={currentWord}
                  fontSize={settings.fontSize}
                  isPlaying={isPlaying}
                />
              </div>

              {/* Progress and Controls */}
              <div className="px-6 py-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 space-y-4">
                {hasText && (
                  <ProgressBar
                    progress={progress}
                    currentIndex={currentIndex}
                    totalWords={words.length}
                    onSeek={jumpTo}
                  />
                )}

                <PlaybackControls
                  playbackState={playbackState}
                  onPlay={play}
                  onPause={pause}
                  onStop={stop}
                  onSkipForward={() => skipForward(1)}
                  onSkipBackward={() => skipBackward(1)}
                  disabled={!hasText}
                />

                <SpeedControl
                  wpm={settings.wpm}
                  onChange={(wpm) => updateSettings({ wpm })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Settings Panel */}
          <SettingsPanel
            settings={settings}
            onSettingsChange={updateSettings}
            onThemeToggle={handleThemeToggle}
          />

          {/* Keyboard shortcuts help */}
          <div className="text-center text-sm text-neutral-500 dark:text-neutral-400">
            <p>
              <kbd className="px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-800 rounded text-xs">Space</kbd> Play/Pause
              {" "}&bull;{" "}
              <kbd className="px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-800 rounded text-xs">&larr;</kbd>
              <kbd className="px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-800 rounded text-xs">&rarr;</kbd> Skip
              {" "}&bull;{" "}
              <kbd className="px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-800 rounded text-xs">Shift</kbd> + Arrows = Skip 10
              {" "}&bull;{" "}
              <kbd className="px-1.5 py-0.5 bg-neutral-200 dark:bg-neutral-800 rounded text-xs">Esc</kbd> Stop
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
