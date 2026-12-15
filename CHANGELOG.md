# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Eight hand-written web exercises — query parsing, payload validation, routing,
  parameterised SQL, transactions, bearer auth, sliding-window rate limiting and
  retries — all runnable in the browser without a web framework.
- Site-wide search over lessons, exercises and headings, opened from the header,
  `/`, or `Ctrl/Cmd+K`.
- `npm run content:check`, which executes every exercise suite against its
  starter during `check` and `build`.
- `npm run deploy:pages`, a one-command production deploy to Cloudflare Pages
  that bakes the canonical URL into the sitemap and metadata.
- A reference solution for all 84 exercises under
  `scripts/content/references/`; `content:check` now also requires each one to
  pass its own suite, so tests that reject a correct answer fail the build.

### Fixed

- Exercise tests could not see the learner's functions, so every suite failed
  with `NameError`. Tests now share the solution namespace.
- `ledger` and `markdown` shipped complete solutions as starters and truncated
  prompts; both now start from a stub with full instructions.
- Code blocks importing packages the browser runtime lacks (FastAPI, pandas,
  requests and others) no longer show a Run button that always fails.
- Five more prompts were cut off mid-sentence: `diamond`, `minesweeper`,
  `hexadecimal`, `octal` and `strain`.
- `count-vowels` asserted two vowels in a string that contains one.

### Changed

- README, CONTRIBUTING, ROADMAP and credits corrected: clone directory, exercise
  counts, lesson numbering, sources and a duplicated maintenance block.

## [0.1.0] - 2026-09-24

### Added

- Initial public release of Ink, a static gamified Python course.
- Eleven-track curriculum with published lessons and exercises, cited sources
  and build-time content validation.
- In-browser CPython 3.14 execution through Pyodide, including code running,
  exercise tests, drafts and console output.
- Local progress system with XP, levels, streaks, badges, profile and
  leaderboard standing stored in the browser.
- Monochrome editorial design system, reading controls, accessibility skip
  link, error boundaries, 404 page and status page.
- SEO routes for robots and sitemap, generated Open Graph and Twitter images,
  privacy and terms pages.
- CI workflow, dependency automation, issue forms, pull request template,
  contribution guide, security policy, code of conduct and support policy.
- Dual licensing package: MIT for software, CC BY-NC-SA 4.0 for original
  course content, with third-party notices.

[0.1.0]: https://github.com/indranil098/python-learn/releases/tag/v0.1.0
