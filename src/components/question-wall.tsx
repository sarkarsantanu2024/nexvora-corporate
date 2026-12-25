"use client";

import { useState } from "react";
import { BUSINESS_QUESTIONS, WALL_LANGS, WALL_QUOTES, type WallLang, type WallLine } from "@/lib/questions";

/* The "Sound familiar?" wall: the business questions (src/lib/questions)
   with the complaints about past websites mixed in, in Bengali, English or
   Hindi (the switch on top; English first). Two columns drift slowly in opposite
   directions; each column is printed twice so the loop has no seam, and the
   copy is hidden from screen readers. Hovering stops it; for reduced motion
   it is a still list that scrolls by hand (see .qwall in globals). */
export function QuestionWall() {
  const [lang, setLang] = useState<WallLang>("en");
  const all: WallLine[] = [];
  BUSINESS_QUESTIONS.forEach((q, i) => {
    all.push(q);
    const quote = WALL_QUOTES[(i - 7) / 8];
    if (i % 8 === 7 && quote) all.push(quote);
  });
  const cols = [all.filter((_, i) => i % 2 === 0), all.filter((_, i) => i % 2 === 1)];
  const indic = lang !== "en";
  const bubble = (q: WallLine, k: number, side: "l" | "r") => (
    <li
      key={k}
      className={`rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-slate-700 shadow-sm ${indic ? "indic leading-relaxed" : ""} ${side === "l" ? "rounded-tl-sm" : "rounded-tr-sm"}`}
    >
      {q.quote ? `\u201C${q[lang]}\u201D` : q[lang]}
    </li>
  );
  // One drifting column of bubbles, printed twice so the loop has no seam.
  const track = (list: WallLine[], down: boolean, side: "l" | "r") => (
    <div className={`qwall-track ${down ? "qwall-down" : ""}`} style={{ animationDuration: `${list.length * 4}s` }}>
      <ul className="space-y-3 pb-3">{list.map((q, k) => bubble(q, k, side))}</ul>
      <ul className="space-y-3 pb-3" aria-hidden="true">{list.map((q, k) => bubble(q, k, side))}</ul>
    </div>
  );
  return (
    <div>
      <div className="flex justify-center lg:justify-end">
        <div role="group" aria-label="Language" className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          {WALL_LANGS.map((l) => (
            <button
              key={l.id}
              type="button"
              lang={l.id}
              aria-pressed={lang === l.id}
              onClick={() => setLang(l.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${lang === l.id ? "bg-brand-600 text-white shadow" : "text-slate-600 hover:text-slate-900"}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
      <div lang={lang} className="qwall relative mt-4 h-[34rem] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] sm:h-[38rem]">
        {/* Phones: every line in one column. */}
        <div className="h-full sm:hidden">{track(all, false, "l")}</div>
        {/* Wider: two columns drifting in opposite directions. */}
        <div className="hidden h-full grid-cols-2 gap-3 sm:grid">
          <div className="min-w-0">{track(cols[0], false, "l")}</div>
          <div className="min-w-0">{track(cols[1], true, "r")}</div>
        </div>
      </div>
    </div>
  );
}
