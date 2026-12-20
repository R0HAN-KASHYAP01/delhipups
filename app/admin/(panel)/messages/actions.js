"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "../../../../lib/adminAuth";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// The dashboard shows unread counts too, so refresh the whole admin area
function refreshAdmin() {
  revalidatePath("/admin", "layout");
}

// Marks one message as read or unread
export async function setMessageRead(id, isRead) {
  if (!UUID_PATTERN.test(id ?? "") || typeof isRead !== "boolean") {
    return { ok: false, message: "Invalid request." };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data, error } = await supabase
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id)
    .select("id");

  if (error) {
    console.error("setMessageRead failed:", error.message);
    return { ok: false, message: "Could not update the message. Please try again." };
  }
  // RLS can silently match zero rows, so check that something changed
  if (!data || data.length === 0) {
    return { ok: false, message: "Message not found, or you are not allowed to change it." };
  }

  refreshAdmin();
  return { ok: true };
}

// Marks every unread message as read
export async function markAllMessagesRead() {
  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read: true })
    .eq("is_read", false);

  if (error) {
    console.error("markAllMessagesRead failed:", error.message);
    return { ok: false, message: "Could not update the messages. Please try again." };
  }

  refreshAdmin();
  return { ok: true };
}

// Permanently deletes one message
export async function deleteMessage(id) {
  if (!UUID_PATTERN.test(id ?? "")) {
    return { ok: false, message: "Invalid request." };
  }

  const { supabase, error: authError } = await requireAdmin();
  if (authError) return { ok: false, message: authError };

  const { data, error } = await supabase
    .from("contact_messages")
    .delete()
    .eq("id", id)
    .select("id");

  if (error || !data || data.length === 0) {
    if (error) console.error("deleteMessage failed:", error.message);
    return { ok: false, message: "Could not delete the message. Please try again." };
  }

  refreshAdmin();
  return { ok: true };
}