"use client";

import { useEffect, useState } from "react";
import type { Note } from "../lib/notes";

type Reaction = "like" | "love" | "dislike";
const reactions: { key: Reaction; icon: string; label: string }[] = [
  { key: "like", icon: "👍", label: "پسندیدم" },
  { key: "love", icon: "💗", label: "عاشقشم" },
  { key: "dislike", icon: "👎", label: "نپسندیدم" },
];

export default function NotesBoard({ notes }: { notes: Note[] }) {
  const [open, setOpen] = useState<string | null>(notes[0]?.slug ?? null);
  const [counts, setCounts] = useState<Record<string, Record<Reaction, number>>>({});
  const [voted, setVoted] = useState<Record<string, Reaction | undefined>>({});

  useEffect(() => {
    try {
      setCounts(JSON.parse(localStorage.getItem("diary-reactions") || "{}"));
      setVoted(JSON.parse(localStorage.getItem("diary-votes") || "{}"));
    } catch { /* a fresh start is fine */ }
  }, []);

  function react(slug: string, key: Reaction) {
    const previous = voted[slug];
    const nextCounts = { ...counts, [slug]: { like: 0, love: 0, dislike: 0, ...counts[slug] } };
    if (previous) nextCounts[slug][previous] = Math.max(0, nextCounts[slug][previous] - 1);
    if (previous !== key) nextCounts[slug][key] += 1;
    const nextVoted = { ...voted, [slug]: previous === key ? undefined : key };
    setCounts(nextCounts); setVoted(nextVoted);
    localStorage.setItem("diary-reactions", JSON.stringify(nextCounts));
    localStorage.setItem("diary-votes", JSON.stringify(nextVoted));
  }

  return <div className="note-stack">
    {notes.map((note, index) => {
      const isOpen = open === note.slug;
      return <article className={`note-card ${isOpen ? "is-open" : ""}`} style={{ "--accent": note.color, "--tilt": `${index % 2 ? 0.35 : -0.25}deg` } as React.CSSProperties} key={note.slug}>
        <button className="note-summary" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : note.slug)}>
          <span className="note-number">۰{index + 1}</span>
          <span className="note-meta"><span>{note.category}</span><time>{note.date}</time></span>
          <strong>{note.title}</strong>
          <span className="note-teaser">{note.excerpt}</span>
          <span className="expand-icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
        </button>
        <div className="note-details" aria-hidden={!isOpen}>
          <div className="note-content" dangerouslySetInnerHTML={{ __html: note.html }} />
          <div className="reaction-row" aria-label="واکنش به یادداشت">
            <span>نظرت چی بود؟</span>
            {reactions.map(item => <button key={item.key} className={voted[note.slug] === item.key ? "selected" : ""} onClick={() => react(note.slug, item.key)} aria-label={item.label}>
              <span>{item.icon}</span><b>{counts[note.slug]?.[item.key] ?? 0}</b>
            </button>)}
          </div>
        </div>
      </article>;
    })}
  </div>;
}
