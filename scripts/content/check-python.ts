import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { readAllExercises } from "../../src/lib/content/read";
import { pythonHarness } from "../../src/lib/pyodide/harness";

const exercises = readAllExercises();

// A reference solution proves the suite accepts a correct answer, not just
// that it rejects the starter. See scripts/content/references/.
const referenceDirectory = path.join(
  process.cwd(),
  "scripts/content/references",
);

const runner = `
${pythonHarness}
import ast
import json
import sys

data = json.load(open(sys.argv[1], encoding="utf-8"))
problems = []
verified = 0

for exercise in data["exercises"]:
    try:
        ast.parse(exercise["tests"])
    except SyntaxError as error:
        problems.append(f'{exercise["id"]}: tests.py does not parse: {error.msg} (line {error.lineno})')
        continue

    result = json.loads(_ink_run_tests(exercise["starter"], exercise["tests"]))

    if result["status"] == "solution_error":
        problems.append(f'{exercise["id"]}: starter.py raises on import: {result["error"].strip().splitlines()[-1]}')
    elif result["status"] == "tests_error":
        problems.append(f'{exercise["id"]}: tests.py raises on import: {result["error"].strip().splitlines()[-1]}')
    elif not result["tests"]:
        problems.append(f'{exercise["id"]}: no tests were collected')
    elif all(test["passed"] for test in result["tests"]):
        problems.append(f'{exercise["id"]}: starter already passes every test')

    if exercise["reference"] is None:
        problems.append(f'{exercise["id"]}: no reference solution in scripts/content/references')
        continue

    reference = json.loads(_ink_run_tests(exercise["reference"], exercise["tests"]))

    if reference["status"] != "ok":
        detail = reference["error"].strip().splitlines()[-1]
        problems.append(f'{exercise["id"]}: reference raises: {detail}')
    else:
        failed = [test for test in reference["tests"] if not test["passed"]]
        if failed:
            problems.append(f'{exercise["id"]}: reference fails {len(failed)} test(s), first: {failed[0]["name"]}: {failed[0]["message"]}')
        else:
            verified += 1

print(json.dumps({"problems": problems, "exercises": len(data["exercises"]), "verified": verified}))
`;

function readReference(track: string, slug: string): string | null {
  const file = path.join(referenceDirectory, track, `${slug}.py`);
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
}

const pythonCandidates = process.env.INK_PYTHON
  ? [process.env.INK_PYTHON]
  : process.platform === "win32"
    ? ["py", "python"]
    : ["python3", "python"];

const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ink-check-"));
const runnerPath = path.join(directory, "runner.py");
const inputPath = path.join(directory, "input.json");

fs.writeFileSync(runnerPath, runner, "utf8");
fs.writeFileSync(
  inputPath,
  JSON.stringify({
    exercises: exercises.map((exercise) => ({
      id: `${exercise.track}/${exercise.slug}`,
      starter: exercise.starter,
      tests: exercise.tests,
      reference: readReference(exercise.track, exercise.slug),
    })),
  }),
  "utf8",
);

let output: string | undefined;
let lastError: unknown;

for (const candidate of pythonCandidates) {
  try {
    output = execFileSync(candidate, [runnerPath, inputPath], {
      encoding: "utf8",
      env: { ...process.env, PYTHONIOENCODING: "utf-8", PYTHONUTF8: "1" },
    });
    break;
  } catch (error) {
    lastError = error;
    const message = error instanceof Error ? error.message : String(error);

    if (message.includes("ENOENT")) {
      continue;
    }

    break;
  }
}

fs.rmSync(directory, { recursive: true, force: true });

if (output === undefined) {
  console.error(
    "Could not run the exercise suites. Requires Python 3; set INK_PYTHON to an interpreter if it is not on PATH.",
  );
  if (lastError instanceof Error) {
    console.error(lastError.message.split("\n")[0]);
  }
  process.exit(1);
}

const report = JSON.parse(output) as {
  problems: string[];
  exercises: number;
  verified: number;
};

if (report.problems.length > 0) {
  console.error("Exercise check failed:");
  for (const problem of report.problems) {
    console.error(`  - ${problem}`);
  }
  process.exit(1);
}

console.log(
  `Exercise suites OK: ${report.exercises} (${report.verified} reference solutions verified).`,
);
