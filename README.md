# TaxesTable — Development README

This project is a small Vite + React + TypeScript app for viewing and editing taxes.

## Prerequisites
- Node.js (v18+ recommended)
- npm (v9+ recommended)

## Install dependencies
Run these commands from the project root (the folder that contains this `package.json`):

```powershell
cd "project"
npm install
```

## Run the dev server
Start the dev server from the `project` directory:

```powershell
npm run dev
```

If you see an error like `'vite' is not recognized` then run Vite via `npx`:

```powershell
npx vite
```

Notes:
- The dev server normally serves at `http://localhost:5173`.
- The `dev` script in `package.json` calls `vite`.

## Build and Preview

```powershell
npm run build
npm run preview
```

## Lint and Typecheck

```powershell
npm run lint
npm run typecheck
```

## Fixing vulnerabilities
If `npm audit` reports vulnerabilities you can attempt automatic fixes:

```powershell
npm audit fix
```

## Quick verification (modal & toast)
1. Open the app in your browser.
2. On the Taxes table, click the edit icon (pencil) for a row to open the edit modal.
3. Change the name or country and click `Save Changes`.
   - While saving you should see the Save button disabled and a spinner label.
   - On success a short success toast appears in the corner.
   - On failure an error message is shown inside the modal.

## Project structure (important files)
- `src/` — application source
  - `src/components/` — React components
    - `src/components/EditTaxModal.tsx` — edit modal (uses UI primitives)
    - `src/components/TaxesTable.tsx` — table view and edit entry point
  - `src/components/ui/` — small reusable UI primitives (`Button`, `Input`, `Select`, `Modal`, `ToastProvider`)
  - `src/api/taxApi.ts` — API helper for taxes and countries
  - `src/types/` — TypeScript interfaces (`tax.ts`, `country.ts`)

## Notes & Troubleshooting
- Ensure you run commands from the `project` folder (where `package.json` lives).
- If the `vite` binary isn't available, `npx vite` executes the locally installed package.
- If running on Windows, ensure PowerShell/NPM are available in PATH and that filesystem syncing (OneDrive) isn't blocking node_modules.
- Network: the app calls an external mock API; ensure your machine has network access.

## Next steps
- Visually verify the modal/save flow after starting the dev server.
- Optionally: replace the simple toast provider with a maintained library (e.g., `react-hot-toast`) for animations.

If you want, I can update the `dev` script to `"dev": "npx vite"` to avoid the local binary missing issue — tell me if you'd like that change.
