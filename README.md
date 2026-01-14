# Reincarnation Arc Validator

Analyze a manuscript against reincarnation-arc metadata and generate a multi-phase diagnostic report (flaw mapping, overcorrection logic, agency moments, escalation audit, and revision hotspots). Runs entirely in the browser; no server-side processing is required.

## Features
- Phase 1: Flaw-to-defense mapping per incarnation
- Phase 2: Overcorrection cascade analysis between incarnations
- Phase 3: Agency moment detection by keyword scan
- Phase 4: Thematic escalation scorecard and index
- CSV export for quick summaries

## Tech Stack
- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- PapaParse (CSV export)

## Requirements
- Node.js 18+ (20+ recommended)
- npm (or a compatible package manager)

## Setup
```bash
npm install
```

## Run Locally
```bash
npm run dev
```
Then open http://localhost:3000

## Build
```bash
npm run build
npm run start
```

## Lint and Typecheck
```bash
npm run lint
npm run typecheck
```

## How It Works
1. Paste your manuscript text into the "Manuscript Text" field.
2. Paste your metadata JSON into the "Incarnation Metadata" field.
3. Click "Validate Arc" to generate the results.

### Chapter Parsing Rules
Chapters are detected by this regex:
```
\bChapter\s+\d+
```
Each metadata chapter number is 1-based and must correspond to a detected chapter in the manuscript text.

## Metadata JSON Schema (Minimum)
```json
{
  "title": "Book Title",
  "protagonist_soul_name": "Soul Name",
  "historical_incarnations": [
    {
      "name": "Incarnation Name",
      "chapters": [1, 2, 3],
      "core_flaw": "string",
      "death_trigger": "string",
      "lesson_failed": "string",
      "psychological_consequence": "string",
      "soul_memory_moment": "string"
    }
  ]
}
```

Notes:
- `chapters` must be a non-empty array of valid chapter numbers.
- Optional fields are ignored if omitted.

## Outputs
- Dashboard: visual flow of flaw progression between incarnations.
- Detailed Report: markdown-formatted narrative of all phases.
- CSV Export: compact tabular summary suitable for spreadsheets.
- Revision Hotspots: prioritized, actionable revision flags.

## Troubleshooting
- "Invalid JSON in metadata": The JSON field must be valid JSON.
- "references invalid chapter": Ensure your manuscript includes "Chapter N" headings and your metadata references valid chapter numbers.
- Empty results: Provide at least one incarnation with valid chapters.
