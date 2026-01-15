# RSVP Speed Reader – Product Specification

## Overview
A modern, distraction-free web application for rapid reading using Rapid Serial Visual Presentation (RSVP) technology. Users can paste or upload text, set a custom reading speed (WPM), and watch words flash one at a time with the Optimal Recognition Point (ORP) highlighted in red. The app supports PDF uploads which are automatically converted to readable text.

## Core Features

### 1. Text Input Methods
- **Paste Text**: Users can paste content directly into a textarea
- **Upload Text File**: Support `.txt` file uploads
- **Upload PDF**: Users can upload PDF files; text is automatically extracted and loaded into the reader

### 2. RSVP Reader
- Display one word at a time in a large, centered display
- Each word shows with the Optimal Recognition Point (ORP) highlighted in red
- WPM control: users set reading speed (50–1000 WPM recommended range)
- Playback controls: Play, Pause, Stop buttons
- Progress bar showing position in document
- Smooth, readable typography (modern sans-serif, high contrast)

### 3. UI/UX
- Clean, modern interface—no cluttered design patterns
- Single-page layout with input area at top, reader display in center
- Optional advanced settings panel:
  - Word chunk size (1–5 words)
  - Font size adjustment
  - Theme toggle (light/dark mode)
- Real-time word count and estimated reading time calculation
- Responsive design (desktop and tablet focused)

## Technical Stack
- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui components
- **Backend**: Next.js API routes (serverless functions)
- **PDF Processing**: `pdf-parse` library for text extraction
- **Deployment**: Vercel (serverless-ready)
- **Storage**: Client-side for session data (no persistence required initially)

## Non-Functional Requirements
- No authentication or user accounts required
- No data persistence between sessions
- Fast, lightweight PDF processing (<5MB files)
- Mobile-responsive but optimized for desktop reading
- Zero external analytics or tracking

## Success Metrics
- PDFs parse and display readable text within 2–3 seconds
- RSVP playback smooth and glitch-free
- UI feels intentional and modern, not hastily built
- User can adjust speed mid-playback without disruption

## Out of Scope
- User accounts and sign-up
- Reading history or saved documents
- Social sharing
- Advanced NLP or comprehension testing
- Analytics
