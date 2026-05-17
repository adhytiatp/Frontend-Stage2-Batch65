import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, LoaderCircle, ShieldCheck, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { fetchProducts, type Product } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat memuat produk."
        );
      } finally {
        setIsLoading(false);
      }
    };

    void loadProducts();
  }, []);

  const summary = useMemo(() => {
    const categories = new Set(products.map((product) => product.category));
    const averagePrice =
      products.length > 0
        ? products.reduce((total, product) => total + product.price, 0) /
          products.length
        : 0;

    return {
      totalProducts: products.length,
      totalCategories: categories.size,
      averagePrice: formatPrice(averagePrice),
    };
  }, [products]);

  return (
    <div className="space-y-8">
      <header className="overflow-hidden rounded-xl border border-slate-200/70 bg-white shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
        <div className="grid gap-8 px-6 py-10 md:grid-cols-[1.4fr_0.8fr] md:px-10 md:py-14">
          <div className="space-y-5">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
              Product Catalog
            </span>
            <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100 md:text-5xl">
              Jelajahi katalog produk modern dalam tampilan grid yang rapi
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 md:text-base">
              Halaman utama mengambil data produk dari API publik lalu
              menampilkannya dalam layout responsif dengan Tailwind CSS dan
              ShadCN UI.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                className="h-11 bg-brand-dark px-4 text-white hover:bg-brand focus-visible:ring-amber-300/50">
                <Link to={isAuthenticated ? "/dashboard" : "/login"}>
                  {isAuthenticated ? "Buka Dashboard" : "Login untuk Dashboard"}
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 border-slate-300 bg-transparent px-4 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                <Link to="/about">Lihat ringkasan project</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Total Produk
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {summary.totalProducts}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Kategori
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {summary.totalCategories}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Harga Rata-Rata
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {summary.averagePrice}
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100">
              Semua Produk
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Grid produk responsif dengan image, kategori, harga, dan rating.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <LayoutGrid className="size-4" />
            Grid layout aktif
          </div>
        </div>

        {isLoading ? (
          <div className="flex min-h-60 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <LoaderCircle className="mr-2 size-4 animate-spin" />
            Memuat produk...
          </div>
        ) : null}

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-950 dark:bg-red-950/30 dark:text-red-300">
            {error}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <Card
              key={product.id}
              className="border border-slate-200/70 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/20">
              <CardHeader className="gap-4">
                <div className="flex aspect-square items-center justify-center rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-40 w-full object-contain"
                  />
                </div>
                <div className="space-y-2">
                  <CardDescription className="capitalize">
                    {product.category}
                  </CardDescription>
                  <CardTitle className="line-clamp-2 text-base font-semibold leading-6 text-slate-900 dark:text-slate-100">
                    {product.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {formatPrice(product.price)}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                    <Star className="size-3.5 fill-current" />
                    {product.rating?.rate ?? "-"}
                  </span>
                </div>
              </CardContent>
              <CardFooter className="mt-auto border-t border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/40">
                <div className="flex w-full items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400">
                    {product.rating?.count ?? 0} review
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="size-4" />
                    Ready
                  </span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
