import type { ReactNode } from "react";
import { Film, LogIn, LogOut } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/auth-context";
import { useFavorites } from "../contexts/favorites-context";
import { Button } from "./ui/button";

export function AppShell() {
  const { favorites } = useFavorites();
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(245,158,11,0.22),_transparent_24%),linear-gradient(135deg,_#f8fafc_0%,_#fff8ee_45%,_#f5f5f4_100%)] text-stone-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-20 mb-8 rounded-3xl border border-white/60 bg-white/75 px-5 py-4 shadow-[0_24px_60px_-30px_rgba(41,37,36,0.35)] backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <NavLink to="/" className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-950 text-amber-400">
                  <Film className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-xl font-bold tracking-tight">
                    Movie List
                  </p>
                  <p className="text-sm text-stone-500">
                    Discover, save, and revisit your picks.
                  </p>
                </div>
              </NavLink>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <nav className="flex items-center gap-2 rounded-full bg-stone-100 p-1">
                <NavItem to="/">Movies</NavItem>
                <NavItem to="/favorites">
                  Favorites
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs text-stone-500">
                    {favorites.length}
                  </span>
                </NavItem>
              </nav>

              <div className="flex items-center gap-3">
                {isAuthenticated ? (
                  <>
                    <div className="hidden text-right sm:block">
                      <p className="text-sm font-medium text-stone-800">
                        @{user?.name}
                      </p>
                      <p className="text-xs text-stone-500">{user?.email}</p>
                    </div>
                    <Button variant="outline" onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <Button asChild variant="accent">
                    <NavLink to="/login">
                      <LogIn className="mr-2 h-4 w-4" />
                      Login
                    </NavLink>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>

        <footer className="mt-10 border-t border-stone-200/80 py-4 text-sm text-stone-500">
          Design by Adhytia Tri Putra
        </footer>
      </div>
    </div>
  );
}

interface NavItemProps {
  children: ReactNode;
  to: string;
}

function NavItem({ children, to }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
          isActive
            ? "bg-white text-stone-950 shadow-sm"
            : "text-stone-600 hover:text-stone-950",
        ].join(" ")
      }>
      {children}
    </NavLink>
  );
}
