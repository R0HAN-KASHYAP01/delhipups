import { createClient } from "./supabase/server";

export const MESSAGES_PAGE_SIZE = 20;

const STATUSES = ["unread", "read"];
const first = (value) => (Array.isArray(value) ? value[0] : value);

// Turns raw URL search params into safe, known values
export function parseMessageParams(searchParams = {}) {
  const status = first(searchParams.status);
  const page = parseInt(first(searchParams.page), 10);

  return {
    status: STATUSES.includes(status) ? status : "",
    page: Number.isFinite(page) ? Math.min(Math.max(page, 1), 10000) : 1,
  };
}

// One page of contact messages, newest first. Runs as the logged-in admin.
export async function getAdminMessages(params) {
  const supabase = await createClient();
  const from = (params.page - 1) * MESSAGES_PAGE_SIZE;

  let query = supabase
    .from("contact_messages")
    .select("id, name, email, subject, message, is_read, created_at", {
      count: "exact",
    });

  if (params.status === "unread") query = query.eq("is_read", false);
  if (params.status === "read") query = query.eq("is_read", true);

  query = query
    .order("created_at", { ascending: false })
    .order("id", { ascending: true })
    .range(from, from + MESSAGES_PAGE_SIZE - 1);

  const { data, count, error } = await query;

  if (error) {
    // Page number beyond the last page: fall back to page 1
    if (error.code === "PGRST103" && params.page > 1) {
      return getAdminMessages({ ...params, page: 1 });
    }
    console.error("getAdminMessages failed:", error.message);
    return { messages: [], total: 0, page: params.page, error: true };
  }

  return {
    messages: data,
    total: count ?? data.length,
    page: params.page,
    error: false,
  };
}

// Number of unread messages (null if the request fails)
export async function getUnreadCount() {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("is_read", false);

  if (error) {
    console.error("getUnreadCount failed:", error.message);
    return null;
  }
  return count ?? 0;
}