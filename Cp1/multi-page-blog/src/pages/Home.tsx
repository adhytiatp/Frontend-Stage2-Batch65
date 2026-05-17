import { Link } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const DUMMY_POSTS = [
  {
    id: 1,
    title: "Mengenal React Router v6",
    excerpt: "Panduan lengkap memahami routing modern di React.",
  },
  {
    id: 2,
    title: "Styling dengan Tailwind CSS",
    excerpt: "Cara cepat dan rapi mendesain UI dengan utility classes.",
  },
  {
    id: 3,
    title: "Kekuatan ShadCN UI",
    excerpt: "Mengapa ShadCN UI menjadi primadona baru untuk komponen React.",
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="text-center py-12 bg-white rounded-xl shadow-sm border border-slate-100 mb-8">
        <h2 className="text-4xl font-serif font-bold text-slate-800 mb-4">
          Selamat Datang di Multi-Page Blog
        </h2>
        <p className="text-slate-600">
          Temukan artikel menarik seputar web development.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DUMMY_POSTS.map((post) => (
          <Card
            key={post.id}
            className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-xl text-brand-dark">
                {post.title}
              </CardTitle>
              <CardDescription>Dipublikasikan hari ini</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700">{post.excerpt}</p>
            </CardContent>
            <CardFooter>
              <Link to={`/post/${post.id}`}>
                <Button
                  variant="default"
                  className="bg-brand-dark hover:bg-brand">
                  Baca Selengkapnya
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
