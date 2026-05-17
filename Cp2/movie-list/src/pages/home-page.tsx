import { useEffect, useMemo, useState } from "react";
import { LoaderCircle, Search } from "lucide-react";
import { MovieCard } from "../components/movie-card";
import type { Movie } from "../types";
import { Input } from "../components/ui/input";
import { getMovies } from "../services/movie-service";

export function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      try {
        setLoading(true);
        setError("");
        const data = await getMovies(controller.signal);
        setMovies(data);
      } catch (loadError) {
        if (!(loadError instanceof Error) || loadError.name !== "AbortError") {
          setError("Movie gagal dimuat. Silakan refresh halaman.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadMovies();

    return () => controller.abort();
  }, []);

  const filteredMovies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return movies;
    }

    return movies.filter((movie) => {
      const haystack = `${movie.title} ${movie.plot} ${movie.genres.join(" ")}`;
      return haystack.toLowerCase().includes(normalizedQuery);
    });
  }, [movies, query]);

  return (
    <section className="space-y-8">
      <div className="grid gap-6 rounded-[2rem] border border-white/60 bg-stone-950 px-6 py-8 text-white shadow-[0_28px_80px_-40px_rgba(12,10,9,0.8)] lg:grid-cols-[1.4fr_0.8fr] lg:px-8">
        <div>
          <p className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-amber-300">
            Checkpoint Project
          </p>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Explore a curated movie list with favorites and protected access.
          </h1>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
          <p className="text-sm font-medium text-amber-200">Quick Search</p>
          <div className="relative mt-3">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari judul, genre, atau sinopsis..."
              className="border-white/15 bg-white pl-10 text-stone-950"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm">
            <StatCard label="Movies" value={movies.length} />
            <StatCard label="Showing" value={filteredMovies.length} />
            <StatCard label="Layout" value="Grid" />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-60 items-center justify-center rounded-3xl border border-stone-200 bg-white/80">
          <div className="flex items-center gap-3 text-stone-600">
            <LoaderCircle className="h-5 w-5 animate-spin" />
            Loading movies...
          </div>
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
          {error}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}

interface StatCardProps {
  label: string;
  value: number | string;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-300">
        {label}
      </p>
    </div>
  );
}
