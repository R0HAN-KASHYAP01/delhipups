"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, RefreshCw } from "lucide-react";
import { useToast } from "./ToastProvider";
import TagInput from "./TagInput";
import FaqEditor from "./FaqEditor";
import Button from "../ui/Button";
import {
  ANIMAL_TYPES,
  SIZES,
  LEVELS,
  COAT_TYPES,
  EMPTY_BREED,
  slugify,
} from "../../lib/breedForm";
import { createBreed, updateBreed } from "../../app/admin/(panel)/breeds/actions";

const baseField =
  "w-full rounded-xl bg-white px-4 py-2.5 text-sm ring-1 transition placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-500";

function ringFor(error) {
  return error ? "ring-brand-600" : "ring-ink/15";
}

function Section({ title, description, children }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({ id, label, required, hint, error, wide, children }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`field-${id}`} className="text-sm font-medium">
        {label}
        {required && (
          <span className="text-brand-600" aria-hidden="true">
            {" "}*
          </span>
        )}
      </label>
      {hint && <p className="text-xs text-muted">{hint}</p>}
      <div className="mt-1">{children}</div>
      {error && (
        <p id={`error-${id}`} role="alert" className="mt-1 text-xs text-brand-700">
          {error}
        </p>
      )}
    </div>
  );
}

function Input({ id, error, ...props }) {
  return (
    <input
      id={`field-${id}`}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `error-${id}` : undefined}
      className={`${baseField} ${ringFor(error)}`}
      {...props}
    />
  );
}

function TextArea({ id, error, ...props }) {
  return (
    <textarea
      id={`field-${id}`}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `error-${id}` : undefined}
      className={`${baseField} ${ringFor(error)}`}
      {...props}
    />
  );
}

function Select({ id, error, options, placeholder, ...props }) {
  return (
    <select
      id={`field-${id}`}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `error-${id}` : undefined}
      className={`${baseField} ${ringFor(error)}`}
      {...props}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

// Two number boxes (min and max) sharing one label
function RangeField({ label, unit, step, minKey, maxKey, values, errors, onChange }) {
  const minError = errors[minKey];
  const maxError = errors[maxKey];

  return (
    <div>
      <p className="text-sm font-medium">
        {label} <span className="font-normal text-muted">({unit})</span>
      </p>
      <div className="mt-1 grid grid-cols-2 gap-2">
        <Input
          id={minKey}
          type="number"
          inputMode="decimal"
          min="0"
          step={step}
          placeholder="Min"
          aria-label={`${label} minimum`}
          value={values[minKey]}
          error={minError}
          onChange={(e) => onChange(minKey, e.target.value)}
        />
        <Input
          id={maxKey}
          type="number"
          inputMode="decimal"
          min="0"
          step={step}
          placeholder="Max"
          aria-label={`${label} maximum`}
          value={values[maxKey]}
          error={maxError}
          onChange={(e) => onChange(maxKey, e.target.value)}
        />
      </div>
      {minError && (
        <p id={`error-${minKey}`} role="alert" className="mt-1 text-xs text-brand-700">
          {minError}
        </p>
      )}
      {maxError && (
        <p id={`error-${maxKey}`} role="alert" className="mt-1 text-xs text-brand-700">
          {maxError}
        </p>
      )}
    </div>
  );
}

export default function BreedForm({ mode, breedId, initialValues }) {
  const router = useRouter();
  const toast = useToast();
  const [isPending, startTransition] = useTransition();

  const [values, setValues] = useState(initialValues ?? EMPTY_BREED);
  const [errors, setErrors] = useState({});
  // In Edit mode the slug is never rewritten automatically
  const [slugTouched, setSlugTouched] = useState(mode === "edit");

  function set(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const { [field]: _removed, ...rest } = current;
      return rest;
    });
  }

  const bind = (field) => ({
    value: values[field],
    error: errors[field],
    onChange: (event) => set(field, event.target.value),
  });

  function handleNameChange(event) {
    const name = event.target.value;
    set("name", name);
    if (!slugTouched) set("slug", slugify(name));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setErrors({});

    startTransition(async () => {
      const result =
        mode === "create"
          ? await createBreed(values)
          : await updateBreed(breedId, values);

      if (result.ok) {
        if (mode === "create") {
          toast.success(`${values.name.trim()} created. You can now add images.`);
          router.push(`/admin/breeds/${result.id}/edit`);
        } else {
          toast.success("Changes saved.");
          router.refresh();
        }
        return;
      }

      const fieldErrors = result.errors ?? {};
      setErrors(fieldErrors);
      toast.error(result.message ?? "Could not save the breed.");

      const firstKey = Object.keys(fieldErrors)[0];
      if (firstKey) {
        requestAnimationFrame(() =>
          document.getElementById(`field-${firstKey}`)?.focus()
        );
      }
    });
  }

  const publicPath = `/${values.animal_type}s/${values.slug || "…"}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <Section title="Basics" description="The essentials shown on cards and at the top of the breed page.">
        <Field id="animal_type" label="Animal type" required error={errors.animal_type}>
          <Select id="animal_type" options={ANIMAL_TYPES} {...bind("animal_type")} />
        </Field>

        <Field id="name" label="Breed name" required error={errors.name}>
          <Input
            id="name"
            type="text"
            maxLength={100}
            value={values.name}
            error={errors.name}
            onChange={handleNameChange}
          />
        </Field>

        <Field
          id="slug"
          label="Slug (URL name)"
          required
          wide
          error={errors.slug}
          hint={
            mode === "edit"
              ? "Changing the slug changes the public web address of this breed."
              : "Generated from the name. You can edit it."
          }
        >
          <div className="flex gap-2">
            <Input
              id="slug"
              type="text"
              maxLength={100}
              value={values.slug}
              error={errors.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", e.target.value.toLowerCase());
              }}
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                set("slug", slugify(values.name));
                setSlugTouched(false);
              }}
              aria-label="Generate slug from name"
              title="Generate from name"
            >
              <RefreshCw size={14} aria-hidden="true" />
            </Button>
          </div>
          <p className="mt-1 text-xs text-muted">
            Public address: <span className="font-medium">{publicPath}</span>
          </p>
        </Field>

        <Field
          id="short_description"
          label="Short description"
          required
          wide
          error={errors.short_description}
          hint={`${values.short_description.trim().length}/300 characters (10 minimum). Shown on breed cards.`}
        >
          <TextArea id="short_description" rows={3} maxLength={300} {...bind("short_description")} />
        </Field>
      </Section>

      <Section title="About the breed">
        <Field id="full_description" label="Full description" wide error={errors.full_description}>
          <TextArea id="full_description" rows={6} {...bind("full_description")} />
        </Field>
        <Field id="origin" label="Origin" error={errors.origin} hint="For example: Newfoundland, Canada">
          <Input id="origin" type="text" maxLength={200} {...bind("origin")} />
        </Field>
        <Field id="history" label="History" wide error={errors.history}>
          <TextArea id="history" rows={5} {...bind("history")} />
        </Field>
      </Section>

      <Section title="Size and lifespan">
        <Field id="size" label="Size category" required error={errors.size}>
          <Select id="size" options={SIZES} placeholder="Select a size" {...bind("size")} />
        </Field>
        <div className="hidden sm:block" />
        <RangeField label="Height" unit="cm" step="0.1" minKey="height_min_cm" maxKey="height_max_cm" values={values} errors={errors} onChange={set} />
        <RangeField label="Weight" unit="kg" step="0.1" minKey="weight_min_kg" maxKey="weight_max_kg" values={values} errors={errors} onChange={set} />
        <RangeField label="Lifespan" unit="years" step="1" minKey="lifespan_min_years" maxKey="lifespan_max_years" values={values} errors={errors} onChange={set} />
      </Section>

      <Section title="Temperament and traits" description="These power the filters on the Dogs and Cats pages.">
        <Field
          id="temperament"
          label="Temperament"
          wide
          error={errors.temperament}
          hint="Press Enter or comma after each word (up to 12). Example: friendly, gentle, active"
        >
          <TagInput
            id="temperament"
            value={values.temperament}
            error={errors.temperament}
            onChange={(tags) => set("temperament", tags)}
          />
        </Field>

        <Field id="energy_level" label="Energy level" required error={errors.energy_level}>
          <Select id="energy_level" options={LEVELS} placeholder="Select a level" {...bind("energy_level")} />
        </Field>
        <Field id="grooming_needs" label="Grooming needs" required error={errors.grooming_needs}>
          <Select id="grooming_needs" options={LEVELS} placeholder="Select a level" {...bind("grooming_needs")} />
        </Field>
        <Field id="coat_type" label="Coat type" required error={errors.coat_type}>
          <Select id="coat_type" options={COAT_TYPES} placeholder="Select a coat type" {...bind("coat_type")} />
        </Field>
        <Field id="shedding_level" label="Shedding" error={errors.shedding_level}>
          <Select id="shedding_level" options={LEVELS} placeholder="Not specified" {...bind("shedding_level")} />
        </Field>
        <Field id="trainability" label="Trainability" error={errors.trainability}>
          <Select id="trainability" options={LEVELS} placeholder="Not specified" {...bind("trainability")} />
        </Field>
        <Field id="apartment_suitability" label="Apartment suitability" error={errors.apartment_suitability}>
          <Select id="apartment_suitability" options={LEVELS} placeholder="Not specified" {...bind("apartment_suitability")} />
        </Field>
        <Field id="family_friendliness" label="Family and children suitability" error={errors.family_friendliness}>
          <Select id="family_friendliness" options={LEVELS} placeholder="Not specified" {...bind("family_friendliness")} />
        </Field>
      </Section>

      <Section title="Care and health">
        <Field id="exercise_requirements" label="Exercise requirements" wide error={errors.exercise_requirements}>
          <TextArea id="exercise_requirements" rows={3} {...bind("exercise_requirements")} />
        </Field>
        <Field id="health_info" label="Health information" wide error={errors.health_info}>
          <TextArea id="health_info" rows={4} {...bind("health_info")} />
        </Field>
      </Section>

      <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
        <h2 className="font-display text-xl font-semibold">FAQs</h2>
        <div className="mt-5">
          <FaqEditor
            value={values.faqs}
            error={errors.faqs}
            onChange={(faqs) => set("faqs", faqs)}
          />
        </div>
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
        <h2 className="font-display text-xl font-semibold">Visibility</h2>
        <div className="mt-5 space-y-4">
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={values.is_published}
              onChange={(e) => set("is_published", e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-brand-600"
            />
            <span>
              <span className="font-medium">Published</span>
              <span className="block text-xs text-muted">
                Unpublished breeds are hidden from the public site.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={values.is_featured}
              onChange={(e) => set("is_featured", e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-brand-600"
            />
            <span>
              <span className="font-medium">Featured</span>
              <span className="block text-xs text-muted">
                Featured breeds appear in the homepage sections (when published).
              </span>
            </span>
          </label>
        </div>
      </section>

      <div className="sticky bottom-0 -mx-4 flex items-center justify-end gap-3 border-t border-ink/10 bg-cream/95 px-4 py-4 backdrop-blur sm:-mx-8 sm:px-8">
        <Button href="/admin/breeds" variant="secondary" size="sm">
          Cancel
        </Button>
        <Button type="submit" size="sm" disabled={isPending}>
          {isPending && <Loader2 size={14} className="animate-spin" aria-hidden="true" />}
          {isPending ? "Saving…" : mode === "create" ? "Create breed" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}