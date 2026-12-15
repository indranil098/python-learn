// Modules the browser runtime cannot load. Pyodide loads the stdlib only, so a
// Run button on these blocks would always fail.
const unavailable = new Set([
  "aiohttp",
  "django",
  "fastapi",
  "flask",
  "httpx",
  "matplotlib",
  "multiprocessing",
  "numpy",
  "pandas",
  "pip",
  "psycopg",
  "psycopg2",
  "pydantic",
  "pydantic_settings",
  "pytest",
  "requests",
  "scipy",
  "sklearn",
  "sqlalchemy",
  "subprocess",
  "tkinter",
  "uvicorn",
  "venv",
]);

const importPattern = /^[ \t]*(?:from|import)[ \t]+([A-Za-z_][A-Za-z0-9_.]*)/gm;

// Fragments in the web track use the framework without importing it.
const frameworkPattern =
  /@app\.|\bBaseModel\b|\b(?:FastAPI|APIRouter|HTTPException|Depends)\(/;

export function unavailableModule(code: string): string | null {
  if (frameworkPattern.test(code)) {
    return "fastapi";
  }

  for (const match of code.matchAll(importPattern)) {
    const root = match[1].split(".")[0];

    if (unavailable.has(root)) {
      return root;
    }
  }

  return null;
}
