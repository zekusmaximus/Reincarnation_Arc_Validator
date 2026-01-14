# Reincarnation Arc Validator

## Project Purpose
A Next.js web application that validates narrative continuity in reincarnation fiction by analyzing the psychological pipeline connecting each incarnation's failure to the next incarnation's overcorrection. Ensures the soul's growth arc feels earned and thematic rather than episodic.

## Key Features
- Input form for manuscript text and incarnation metadata
- Five processing phases: Flaw-to-Defense Mapping, Overcorrection Detector, Agency Moment Locator, Thematic Escalation Auditor, Revision Hotspots
- Interactive dashboard visualizing flaw-pipeline as flowchart
- Detailed markdown report with full analysis
- CSV export for tabular summary
- Actionable revision hotspots list

## Architectural Decisions
- Built with Next.js 15, React 19, TypeScript, Tailwind CSS v4
- Uses Bun as package manager
- Server components by default, client components only when needed
- No database required; all processing done in-memory
- CSV export handled with papaparse library

## Major Changes
- Initial setup: Basic Next.js project with required dependencies
- Added papaparse for CSV functionality
- Implemented input form and processing logic
- Created dashboard, report, and export components
- Added error handling and validation
- Completed full implementation and committed to repository