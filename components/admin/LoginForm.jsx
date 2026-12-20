"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createClient } from "../../lib/supabase/client";
import Button from "../ui/Button";

const inputClasses =
  "mt-1 w-full rounded-xl bg-white px-4 py-3 text-sm ring-1 ring-ink/15 transition placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-500";

export default function LoginForm({ initialError = "" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(initialError);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { data, error: signInError } = await supabase.auth.signInWithPassword(
      { email: email.trim(), password }
    );

    if (signInError || !data?.user) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    // Signed in, but is this account an admin?
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .maybeSingle();

    if (profile?.role !== "admin") {
      await supabase.auth.signOut();
      setError("This account does not have admin access.");
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
      {error && (
        <p
          role="alert"
          className="rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-700"
        >
          {error}
        </p>
      )}

      <div>
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="password" className="text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClasses}
        />
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={loading || !email || !password}
      >
        {loading && (
          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
        )}
        {loading ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}