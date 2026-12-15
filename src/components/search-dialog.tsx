"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type LessonEntry = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  headings: { text: string }[];
};

type ExerciseEntry = {
  slug: string;
  title: string;
  summary: string;
  difficulty: string;
};

type Track = {
  slug: string;
  lessons: LessonEntry[];
  exercises: ExerciseEntry[];
};

type Result = {
  href: string;
  title: string;
  meta: string;
  haystack: string;
};

function trackName(slug: string) {
  return slug.replace(/-/g, " ");
}

function buildResults(tracks: Track[]): Result[] {
  return tracks.flatMap((track) => [
    ...track.lessons.map((lesson) => ({
      href: `/learn/${track.slug}/${lesson.slug}`,
      title: lesson.title,
      meta: `${trackName(track.slug)} · lesson`,
      haystack: [
        lesson.title,
        lesson.summary,
        ...lesson.tags,
        ...lesson.headings.map((heading) => heading.text),
      ]
        .join(" ")
        .toLowerCase(),
    })),
    ...track.exercises.map((exercise) => ({
      href: `/learn/${track.slug}/exercises/${exercise.slug}`,
      title: exercise.title,
      meta: `${trackName(track.slug)} · exercise`,
      haystack: [exercise.title, exercise.summary, exercise.difficulty]
        .join(" ")
        .toLowerCase(),
    })),
  ]);
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[] | null>(null);
  const [failed, setFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (
        (event.key === "k" && (event.metaKey || event.ctrlKey)) ||
        (event.key === "/" && !typing)
      ) {
        event.preventDefault();
        setQuery("");
        setOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open || results) {
      return;
    }

    const load = async () => {
      try {
        const response = await fetch("/content-index.json");

        if (!response.ok) {
          throw new Error(String(response.status));
        }

        const data = (await response.json()) as { tracks: Track[] };
        setResults(buildResults(data.tracks));
      } catch {
        setFailed(true);
      }
    };

    void load();
  }, [open, results]);

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();

    if (!needle || !results) {
      return [];
    }

    return results
      .filter((result) => result.haystack.includes(needle))
      .sort((left, right) => {
        const leftTitle = left.title.toLowerCase().startsWith(needle) ? 0 : 1;
        const rightTitle = right.title.toLowerCase().startsWith(needle) ? 0 : 1;
        return leftTitle - rightTitle;
      })
      .slice(0, 12);
  }, [query, results]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setQuery("");
          setOpen(true);
        }}
        className="font-mono text-[0.6875rem] tracking-[0.14em] text-ink-60 uppercase transition-colors hover:text-ink"
      >
        Search
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Search lessons and exercises"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setOpen(false);
          }
        }}
        className="m-auto w-[min(40rem,92vw)] border border-rule-strong bg-paper p-0 backdrop:bg-ink/20"
      >
        <div className="border-b border-rule p-4">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search lessons, exercises, headings"
            aria-label="Search"
            className="w-full bg-transparent font-mono text-sm outline-none placeholder:text-ink-40"
          />
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {failed ? (
            <p className="p-3 font-mono text-xs text-ink-60">
              Search index unavailable.
            </p>
          ) : null}

          {query.trim() && matches.length === 0 && !failed ? (
            <p className="p-3 font-mono text-xs text-ink-60">No matches.</p>
          ) : null}

          <ul>
            {matches.map((result) => (
              <li key={result.href}>
                <Link
                  href={result.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-rule px-3 py-2.5 last:border-b-0 hover:bg-wash"
                >
                  <span className="block text-sm">{result.title}</span>
                  <span className="mt-0.5 block font-mono text-[0.625rem] tracking-[0.14em] text-ink-40 uppercase">
                    {result.meta}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p aria-live="polite" className="sr-only">
          {query.trim() ? `${matches.length} results` : ""}
        </p>
      </dialog>
    </>
  );
}
