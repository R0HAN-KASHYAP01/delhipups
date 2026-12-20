import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import AdminShell from "../../../components/admin/AdminShell";
import { ToastProvider } from "../../../components/admin/ToastProvider";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

// Never cache admin pages
export const dynamic = "force-dynamic";

// The real admin gate: the user must be logged in AND have role = 'admin'.
// getUser() asks Supabase to verify the session instead of trusting the cookie.
export default async function AdminLayout({ children }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") redirect("/admin/login?reason=forbidden");

  return (
    <ToastProvider>
      <AdminShell email={user.email}>{children}</AdminShell>
    </ToastProvider>
  );
}