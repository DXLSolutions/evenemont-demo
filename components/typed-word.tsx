"use client";

import { useEffect, useState } from "react";

/** Types each word, holds, deletes, moves on. Static for reduced motion. */
export function TypedWord({ words, className = "" }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [phase, setPhase] = useState<"hold" | "delete" | "type">("hold");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = words[index];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "hold") t = setTimeout(() => setPhase("delete"), 1900);
    else if (phase === "delete") {
      if (text.length === 0) {
        setIndex((i) => (i + 1) % words.length);
        setPhase("type");
      } else t = setTimeout(() => setText((s) => s.slice(0, -1)), 38);
    } else {
      if (text === word) setPhase("hold");
      else t = setTimeout(() => setText(word.slice(0, text.length + 1)), 70);
    }
    return () => clearTimeout(t);
  }, [phase, text, index, words]);

  return (
    <span aria-hidden className={className}>
      {text}
      <span className="caret" />
    </span>
  );
}
