export default function About() {
  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-100 mt-10">
      <h2 className="text-3xl font-serif font-bold text-brand-dark mb-6 border-b pb-4">
        Tentang Kami
      </h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Multi-Page Blog adalah platform edukasi yang dibangun menggunakan
        teknologi modern seperti
        <strong className="text-slate-900">
          {" "}
          ReactJS, TypeScript, Tailwind CSS v3,
        </strong>{" "}
        dan <strong className="text-slate-900">ShadCN UI</strong>.
      </p>
      <p className="text-slate-700 leading-relaxed">
        Tujuan dari blog ini adalah untuk mendemonstrasikan implementasi{" "}
        <em>Nested Route</em> dan <em>Dynamic Route</em>
        menggunakan React Router, serta menampilkan desain antarmuka yang bersih
        dan responsif.
      </p>
    </div>
  );
}
