import { spawnSync } from "node:child_process";

// The canonical URL is baked into sitemap.xml, robots.txt and metadata.
const env = {
  ...process.env,
  NEXT_PUBLIC_SITE_URL: "https://ink-python.pages.dev",
};

const build = spawnSync("npm", ["run", "build"], {
  stdio: "inherit",
  env,
  shell: true,
});
if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

const deploy = spawnSync(
  "npx",
  [
    "--yes",
    "wrangler",
    "pages",
    "deploy",
    "out",
    "--project-name",
    "ink-python",
    "--branch",
    "main",
  ],
  { stdio: "inherit", env, shell: true },
);

process.exit(deploy.status ?? 1);
