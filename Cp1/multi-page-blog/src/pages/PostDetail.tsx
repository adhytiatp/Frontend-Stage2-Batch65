import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function PostDetail() {
  // Menangkap parameter dinamis dari URL (contoh: /post/1 -> id = "1")
  const { id } = useParams<{ id: string }>();

  return (
    <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-100 min-h-[60vh] mt-6">
      <Link to="/">
        <Button variant="outline" className="mb-8">
          &larr; Kembali ke Home
        </Button>
      </Link>

      <article className="prose lg:prose-xl max-w-none">
        <h1 className="text-4xl font-serif font-extrabold text-slate-900 mb-4">
          Detail Postingan Blog #{id}
        </h1>
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-8 border-b pb-8">
          <span>Oleh Admin</span>
          <span>•</span>
          <span>5 Menit Membaca</span>
        </div>

        <p className="text-slate-700 leading-relaxed text-lg mb-6">
          Ini adalah konten dinamis untuk artikel dengan ID{" "}
          <strong>{id}</strong>. Dalam aplikasi dunia nyata, Anda akan
          menggunakan ID ini untuk melakukan <em>fetch</em> data dari API atau
          database.
        </p>
        <p className="text-slate-700 leading-relaxed text-lg">
          Karena kita telah meng-extend spacing pada Tailwind config, kita bisa
          menggunakan class khusus jika diperlukan, dan kita juga menggunakan
          warna kustom{" "}
          <span className="text-brand-dark font-semibold">brand-dark</span>{" "}
          untuk konsistensi tema.
        </p>
      </article>
    </div>
  );
}
