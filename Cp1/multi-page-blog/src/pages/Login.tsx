import { type FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LockKeyhole, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";

type LocationState = {
  from?: {
    pathname?: string;
  };
};

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from =
    (location.state as LocationState | null)?.from?.pathname || "/dashboard";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Username dan password wajib diisi.");
      return;
    }

    login(username);
    navigate(from, { replace: true });
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center">
      <Card className="w-full max-w-md border border-slate-200/70 bg-white/95 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950/90 dark:shadow-black/20">
        <CardHeader className="space-y-3 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex size-12 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
            <LockKeyhole className="size-5" />
          </div>
          <CardTitle className="text-2xl font-serif text-slate-900 dark:text-slate-100">
            Login ke dashboard katalog
          </CardTitle>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Simulasi login dan logout menggunakan AuthContext dengan token di
            local storage.
          </p>
        </CardHeader>

        <CardContent className="pt-6">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label
                htmlFor="username"
                className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-amber-400"
                placeholder="mis. admin"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-amber-400"
                placeholder="isi bebas untuk simulasi"
              />
            </div>

            {error ? (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-950 dark:bg-red-950/40 dark:text-red-300">
                {error}
              </p>
            ) : null}

            <Button
              type="submit"
              className="h-11 w-full bg-brand-dark text-white hover:bg-brand focus-visible:ring-amber-300/50">
              <LogIn className="size-4" />
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
