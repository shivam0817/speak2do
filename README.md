# Speak2Do

Turn a spoken or typed command into a task. This new portfolio implementation uses React, TypeScript and the browser Web Speech API.

## Run
With Node.js 24 and npm, run `npm install`, `npm test`, then `npm start`. Open http://127.0.0.1:4173.

1. Type **add finish lab report** or press **Use voice** and speak it.
2. Review the text and press Apply. Try **complete one**, **reopen 1** and **delete 1**.
3. Search by task title. Changes stay in this browser, even when you refresh.

Voice recognition depends on browser support and permission. Your browser may send audio to its speech service. Typing works without a microphone. Nothing is recorded by the app. No cloud sync or database server is required.

## Storage schema
The localStorage key `tasks-v1` holds a JSON array of objects with a numeric id, string title (1–160 characters) and boolean done flag. Clearing site data removes the list. Tests cover commands, not microphone hardware.

## Project flow

```mermaid
flowchart TD
  A[Spoken command] --> B[Browser speech recognition]
  B --> C[Review command]
  D[Typed command] --> C
  C --> E[Validate and apply task change]
  E --> F[(Browser local storage)]
  F --> G[Searchable task list]
```
