"use server";

import { createPublicClient } from "../../lib/supabase/public";
import { validateContact } from "../../lib/contactValidation";

export async function submitContact(formData) {
  // Spam trap: real visitors never see or fill this hidden field.
  // Pretend it worked so bots don't learn they were caught.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { ok: true };
  }

  const { values, errors } = validateContact({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const supabase = createPublicClient();

  // No .select() after insert: visitors are not allowed to read messages back
  const { error } = await supabase.from("contact_messages").insert({
    name: values.name,
    email: values.email,
    subject: values.subject,
    message: values.message,
  });

  if (error) {
    console.error("submitContact failed:", error.message);
    return {
      ok: false,
      errors: {},
      message:
        "We couldn’t send your message right now. Please try again in a moment.",
    };
  }

  return { ok: true };
}