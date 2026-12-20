import { createClient } from "./supabase/server";

// Used by admin server actions. Confirms the caller is logged in AND an admin,
// then hands back a Supabase client that runs as that user (so RLS applies too).
export async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      supabase: null,
      error: "Your session has expired. Please sign in again.",
    };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    return { supabase: null, error: "You do not have permission to do this." };
  }

  return { supabase, error: null };
}