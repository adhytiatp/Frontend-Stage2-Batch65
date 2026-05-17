export default function About() {
  return (
    <section className="mx-auto max-w-3xl rounded-xl border border-slate-200/70 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
      <h2 className="mb-6 border-b border-slate-200 pb-4 text-3xl font-serif font-bold text-brand-dark dark:border-slate-800 dark:text-brand-light">
        Ringkasan Product Catalog
      </h2>
      <div className="space-y-4 leading-8 text-slate-700 dark:text-slate-300">
        <p>
          Project ini menampilkan katalog produk dengan tema e-commerce ringan
          menggunakan React, TypeScript, Tailwind CSS, dan ShadCN UI.
        </p>
        <p>
          Data produk diambil dari API publik lalu dirender dalam grid responsif
          yang nyaman dipindai di desktop maupun mobile.
        </p>
        <p>
          User yang sudah login bisa membuka dashboard private, sementara proses
          login dan logout disimulasikan lewat <em>AuthContext</em> dan token di
          local storage.
        </p>
      </div>
    </section>
  );
}
