import { BarChart3, Boxes, ShieldCheck, ShoppingBag } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Dashboard() {
  const { token } = useAuth();

  return (
    <section className="space-y-6">
      <header className="rounded-xl border border-slate-200/70 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
        <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          Private Dashboard
        </span>
        <h1 className="mt-4 text-3xl font-serif font-bold text-slate-900 dark:text-slate-100">
          Dashboard hanya untuk user yang sudah login
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Halaman ini diproteksi oleh private route. Token login aktif tersimpan
          di local storage dan dibaca melalui AuthContext.
        </p>
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          Token aktif: <span className="font-medium">{token}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Produk Aktif",
            value: "20",
            icon: ShoppingBag,
          },
          {
            title: "Kategori",
            value: "4",
            icon: Boxes,
          },
          {
            title: "Protected View",
            value: "Enabled",
            icon: ShieldCheck,
          },
          {
            title: "Insight",
            value: "Live",
            icon: BarChart3,
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200/70 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {item.title}
              </p>
              <item.icon className="size-5 text-brand-dark dark:text-brand-light" />
            </div>
            <p className="mt-4 text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
