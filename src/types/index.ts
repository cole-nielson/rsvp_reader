export type PlaybackState = "stopped" | "playing" | "paused";

export interface RSVPSettings {
  wpm: number;
  chunkSize: number;
  fontSize: number;
  theme: "light" | "dark";
}

export interface RSVPState {
  words: string[];
  currentIndex: number;
  playbackState: PlaybackState;
  settings: RSVPSettings;
}

export interface TextStats {
  wordCount: number;
  estimatedTime: number; // in seconds
}
