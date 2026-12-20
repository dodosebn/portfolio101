import { useEffect, useState, type ReactNode } from "react";
import supabase from "#/lib/supabase";
export default function Account({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>();
  const [error, setError] = useState("");
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_, session) =>
      setUser(session?.user.id ?? null),
    );
    return () => data.subscription.unsubscribe();
  }, []);
  if (user === undefined)
    return <p className="wrap blockline">Checking session…</p>;
  if (user)
    return (
      <div key={user}>
        <div className="wrap py-4">
          <button onClick={() => supabase.auth.signOut()}>Sign out</button>
        </div>
        {children}
      </div>
    );
  return (
    <main className="wrap blockline">
      <h2>Admin sign in</h2>
      <form
        className="grid gap-4 max-w-sm"
        onSubmit={async (e) => {
          e.preventDefault();
          const fields = new FormData(e.currentTarget);
          const { error } = await supabase.auth.signInWithPassword({
            email: String(fields.get("email")),
            password: String(fields.get("password")),
          });
          setError(error?.message ?? "");
        }}
      >
        <label>
          Email
          <input
            className="block w-full border p-3"
            type="email"
            name="email"
            autoComplete="username"
            required
          />
        </label>
        <label>
          Password
          <input
            className="block w-full border p-3"
            type="password"
            name="password"
            autoComplete="current-password"
            required
          />
        </label>
        <button className="solid">Sign in</button>
        <p role="alert">{error}</p>
      </form>
    </main>
  );
}
