# AI Resume Analyzer

A browser-only web app that reads a PDF resume, finds skills, scores it and suggests improvements.

## How to run
1. Unzip the folder. Keep all files together.
2. Install VS Code, then the "Live Server" extension.
3. Open the folder in VS Code (File > Open Folder).
4. Right-click index.html > Open with Live Server.
(Double-clicking index.html also usually works.)
An internet connection is needed to load the PDF.js library.

## Files
- index.html : page structure (upload box and dashboard)
- style.css  : colors, layout, mobile design
- analyzer.js: skill lists, scoring and suggestions
- script.js  : reads the PDF and displays results
- README.md  : this guide

## Flow
PDF -> PDF.js extracts text -> analyzer.js matches patterns -> script.js updates the dashboard

## Honest note
The analysis is rule-based (keyword and pattern matching), not a trained AI model.
The score is a learning guide, not what any company's hiring software will give.

## Ideas to extend
- Add more skills and roles in analyzer.js
- Add OCR for scanned resumes
- Connect a real AI model through a small backend (never put an API key in browser code)
