import { LogIn, LogOut, Package2 } from "lucide-react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";

export default function Layout() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <nav className="border-b border-white/10 bg-brand-dark text-white shadow-lg shadow-amber-900/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/10">
              <Package2 className="size-5" />
            </div>
            <div>
              <Link to="/" className="text-2xl font-serif font-bold">
                Product Catalog
              </Link>
              <p className="text-sm text-white/75">
                Fetch API, grid catalog, dan dashboard private
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
            <div className="flex flex-wrap items-center gap-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 ${
                    isActive ? "bg-white/10 text-brand-light" : "text-white"
                  }`
                }>
                Catalog
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 ${
                    isActive ? "bg-white/10 text-brand-light" : "text-white"
                  }`
                }>
                About
              </NavLink>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 ${
                    isActive ? "bg-white/10 text-brand-light" : "text-white"
                  }`
                }>
                Dashboard
              </NavLink>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              {isAuthenticated ? (
                <Button
                  type="button"
                  variant="outline"
                  className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white focus-visible:ring-amber-300/60"
                  onClick={handleLogout}>
                  <LogOut className="size-4" />
                  Logout
                </Button>
              ) : (
                <Button
                  asChild
                  variant="outline"
                  className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white focus-visible:ring-amber-300/60">
                  <Link to="/login">
                    <LogIn className="size-4" />
                    Login
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
        <Outlet />
      </main>
    </div>
  );
}
