import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import LoginForm from "../../../components/admin/LoginForm";

export const metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({ searchParams }) {
  const { reason } = await searchParams;

  // Already signed in as an admin? Skip the form.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (profile?.role === "admin") redirect("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm ring-1 ring-ink/5">
        <p className="font-display text-2xl font-semibold text-brand-600">
          DelhiPups
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold">
          Admin sign in
        </h1>
        <p className="mt-2 text-sm text-muted">
          Sign in with your administrator account to manage breeds, images and
          messages.
        </p>

        <LoginForm
          initialError={
            reason === "forbidden"
              ? "This account does not have admin access."
              : ""
          }
        />
      </div>
    </div>
  );
}