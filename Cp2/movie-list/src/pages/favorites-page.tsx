import { useNavigate } from "react-router-dom";
import { EmptyState } from "../components/empty-state";
import { MovieCard } from "../components/movie-card";
import { useAuth } from "../contexts/auth-context";
import { useFavorites } from "../contexts/favorites-context";

export function FavoritesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { favorites } = useFavorites();

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] border border-white/60 bg-white/80 px-6 py-8 shadow-[0_24px_60px_-40px_rgba(41,37,36,0.45)]">
        <p className="text-sm uppercase tracking-[0.22em] text-stone-500">
          Favorites
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-stone-950">
          Welcome back, {user?.name}.
        </h1>
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          title="Belum ada favorite movie"
          description="Tambahkan movie dari halaman utama agar daftar favoritmu mulai terisi."
          actionLabel="Kembali ke Movies"
          onAction={() => navigate("/")}
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}
