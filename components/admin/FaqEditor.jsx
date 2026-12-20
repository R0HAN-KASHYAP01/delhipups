"use client";

import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import Button from "../ui/Button";

const inputClasses =
  "w-full rounded-xl bg-white px-4 py-2.5 text-sm ring-1 ring-ink/15 placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-500";

const iconButton =
  "rounded-full p-2 text-muted transition hover:bg-cream hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent";

export default function FaqEditor({ value, onChange, error }) {
  function update(index, field, text) {
    onChange(value.map((faq, i) => (i === index ? { ...faq, [field]: text } : faq)));
  }

  function move(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  return (
    <div id="field-faqs" tabIndex={-1} className="focus:outline-none">
      {value.length === 0 && (
        <p className="text-sm text-muted">
          No FAQs yet. They appear as an accordion on the breed page.
        </p>
      )}

      <ul className="space-y-4">
        {value.map((faq, index) => (
          <li
            key={index}
            className="rounded-2xl bg-cream/60 p-4 ring-1 ring-ink/5"
          >
            <div className="flex items-start gap-3">
              <div className="flex-1 space-y-3">
                <div>
                  <label htmlFor={`faq-q-${index}`} className="text-xs font-medium text-muted">
                    Question {index + 1}
                  </label>
                  <input
                    id={`faq-q-${index}`}
                    type="text"
                    value={faq.question}
                    maxLength={200}
                    onChange={(e) => update(index, "question", e.target.value)}
                    className={`mt-1 ${inputClasses}`}
                  />
                </div>
                <div>
                  <label htmlFor={`faq-a-${index}`} className="text-xs font-medium text-muted">
                    Answer
                  </label>
                  <textarea
                    id={`faq-a-${index}`}
                    rows={3}
                    value={faq.answer}
                    maxLength={1000}
                    onChange={(e) => update(index, "answer", e.target.value)}
                    className={`mt-1 ${inputClasses}`}
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  aria-label={`Move question ${index + 1} up`}
                  className={iconButton}
                >
                  <ChevronUp size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === value.length - 1}
                  aria-label={`Move question ${index + 1} down`}
                  className={iconButton}
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onChange(value.filter((_, i) => i !== index))}
                  aria-label={`Remove question ${index + 1}`}
                  className={`${iconButton} hover:!bg-red-50 hover:!text-red-600`}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {error && (
        <p id="error-faqs" role="alert" className="mt-3 text-xs text-brand-700">
          {error}
        </p>
      )}

      {value.length < 20 && (
        <Button
          variant="secondary"
          size="sm"
          className="mt-4"
          onClick={() => onChange([...value, { question: "", answer: "" }])}
        >
          <Plus size={14} aria-hidden="true" />
          Add question
        </Button>
      )}
    </div>
  );
}