# Development Guide & Local Workflow

## 1. Prerequisites

- **Node.js:** Node 20.x or higher recommended.
- **Package Manager:** `npm` (project includes `package-lock.json` lockfile v3).
- **Environment:** Windows PowerShell / macOS / Linux.

## 2. Installation & Getting Started

```bash
# Clone the repository
git clone https://github.com/Marujigar/portfolio.git
cd portfolio

# Install dependencies (only when setting up a new environment)
npm install

# Start local Next.js development server
npm run dev
```

The application becomes available at:
`http://localhost:3000`

## 3. Available NPM Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Runs Next.js development server with hot module reloading and Fast Refresh. |
| `npm run build` | Compiles production assets into `.next/` and verifies type and syntax integrity. |
| `npm run start` | Boots the compiled Next.js production server. |
| `npm run lint` | Runs ESLint 9 against all source files using Next.js config rules. |

## 4. Developer Inner Loop

When modifying frontend components:
1. Verify what files require changes.
2. Maintain existing class tokens, CSS variables, and layout structure.
3. Keep the browser open or verify via `npm run lint` and `npm run build` before pushing commits.
4. Review Git status and diffs cleanly:
   ```bash
   git status --short
   git diff
   ```
