"use client";

import { useState } from "react";
import { X } from "lucide-react";

// Type a word, press Enter or comma to add it. Backspace removes the last one.
export default function TagInput({
  id,
  value,
  onChange,
  error,
  max = 12,
  placeholder = "Type a word and press Enter",
}) {
  const [draft, setDraft] = useState("");

  function addTags(text) {
    const next = [...value];
    text
      .split(",")
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean)
      .forEach((tag) => {
        if (next.length < max && tag.length <= 30 && !next.includes(tag)) {
          next.push(tag);
        }
      });
    onChange(next);
    setDraft("");
  }

  function handleChange(event) {
    const text = event.target.value;
    if (text.includes(",")) addTags(text);
    else setDraft(text);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault(); // Enter must not submit the whole form
      if (draft.trim()) addTags(draft);
    } else if (event.key === "Backspace" && !draft && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-2 rounded-xl bg-white px-3 py-2 ring-1 focus-within:ring-2 focus-within:ring-brand-500 ${
        error ? "ring-brand-600" : "ring-ink/15"
      }`}
    >
      {value.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-full bg-sage-100 py-1 pl-3 pr-1.5 text-xs font-medium capitalize text-sage-700"
        >
          {tag}
          <button
            type="button"
            onClick={() => onChange(value.filter((t) => t !== tag))}
            aria-label={`Remove ${tag}`}
            className="rounded-full p-0.5 transition hover:bg-sage-500/20"
          >
            <X size={12} aria-hidden="true" />
          </button>
        </span>
      ))}
      <input
        id={`field-${id}`}
        type="text"
        value={draft}
        maxLength={30}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onBlur={() => draft.trim() && addTags(draft)}
        disabled={value.length >= max}
        placeholder={value.length >= max ? "Maximum reached" : placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `error-${id}` : undefined}
        className="min-w-[160px] flex-1 bg-transparent py-1 text-sm placeholder:text-muted/70 focus:outline-none"
      />
    </div>
  );
}