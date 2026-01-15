# RSVP Speed Reader

A modern, distraction-free web application for rapid reading using Rapid Serial Visual Presentation (RSVP) technology.

## Features

- **Multiple Input Methods**: Paste text directly, upload `.txt` files, or upload PDF files (auto-extracted)
- **RSVP Display**: Words flash one at a time with the Optimal Recognition Point (ORP) highlighted in red
- **Adjustable Speed**: Set reading speed from 50 to 1000 words per minute
- **Playback Controls**: Play, pause, and stop buttons
- **Progress Tracking**: Visual progress bar with seek functionality
- **Customizable Settings**: Adjust font size (24-96px), word chunk size (1-5 words), and theme
- **Keyboard Shortcuts**:
  - `Space` - Play/Pause
  - `Left/Right` arrows - Skip 1 word
  - `Shift` + Arrows - Skip 10 words
  - `Esc` - Stop

## Tech Stack

- **Frontend**: Next.js 16 + TypeScript + Tailwind CSS
- **UI Components**: Custom shadcn/ui-style components
- **PDF Processing**: pdf-parse library
- **Styling**: Tailwind CSS with dark mode support

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/parse-pdf/route.ts  # PDF parsing endpoint
│   ├── layout.tsx
│   ├── page.tsx                # Main application
│   └── globals.css
├── components/
│   ├── ui/                     # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── slider.tsx
│   │   └── switch.tsx
│   ├── text-input.tsx          # Text paste and file upload
│   ├── rsvp-display.tsx        # Main word display with ORP
│   ├── playback-controls.tsx   # Play/pause/stop controls
│   ├── speed-control.tsx       # WPM slider
│   ├── progress-bar.tsx        # Reading progress indicator
│   ├── settings-panel.tsx      # Theme and font settings
│   └── reading-stats.tsx       # Word count and time estimate
├── hooks/
│   └── use-rsvp.ts             # Core RSVP engine logic
├── lib/
│   ├── orp.ts                  # ORP calculation utilities
│   └── utils.ts                # Helper functions
└── types/
    └── index.ts                # TypeScript interfaces
```

## How RSVP Works

The Optimal Recognition Point (ORP) is the character position where the human eye naturally focuses when reading. By positioning each word so its ORP appears at a fixed focal point, RSVP eliminates eye movement and allows for significantly faster reading speeds.

### ORP Position Rules:
- 1 character: position 0
- 2-5 characters: position 1
- 6-9 characters: position 2
- 10-13 characters: position 3
- 14+ characters: position 4

## License

ISC
