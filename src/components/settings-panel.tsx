"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { RSVPSettings } from "@/types";
import { Settings, Type, Layers, Moon } from "lucide-react";

interface SettingsPanelProps {
  settings: RSVPSettings;
  onSettingsChange: (settings: Partial<RSVPSettings>) => void;
  onThemeToggle: () => void;
}

export function SettingsPanel({
  settings,
  onSettingsChange,
  onThemeToggle,
}: SettingsPanelProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <Settings className="h-4 w-4" />
          Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Font Size */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm flex items-center gap-2">
              <Type className="h-4 w-4" />
              Font Size
            </label>
            <span className="text-sm font-mono text-neutral-600 dark:text-neutral-400">
              {settings.fontSize}px
            </span>
          </div>
          <Slider
            value={settings.fontSize}
            min={24}
            max={96}
            step={4}
            onChange={(value) => onSettingsChange({ fontSize: value })}
          />
        </div>

        {/* Chunk Size */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Words per chunk
            </label>
            <span className="text-sm font-mono text-neutral-600 dark:text-neutral-400">
              {settings.chunkSize}
            </span>
          </div>
          <Slider
            value={settings.chunkSize}
            min={1}
            max={5}
            step={1}
            onChange={(value) => onSettingsChange({ chunkSize: value })}
          />
        </div>

        {/* Theme Toggle */}
        <div className="flex items-center justify-between">
          <label className="text-sm flex items-center gap-2">
            <Moon className="h-4 w-4" />
            Dark Mode
          </label>
          <Switch
            checked={settings.theme === "dark"}
            onCheckedChange={onThemeToggle}
          />
        </div>
      </CardContent>
    </Card>
  );
}
