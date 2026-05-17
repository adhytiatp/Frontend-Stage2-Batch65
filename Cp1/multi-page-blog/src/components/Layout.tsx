import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="bg-brand-dark text-white p-4 shadow-md">
        <div className="container mx-auto flex gap-6 items-center max-w-4xl">
          <h1 className="text-2xl font-serif font-bold mr-auto">MyBlog</h1>
          <Link to="/" className="hover:text-brand-light transition-colors">
            Home
          </Link>
          <Link
            to="/about"
            className="hover:text-brand-light transition-colors">
            About
          </Link>
        </div>
      </nav>

      {/* Outlet adalah tempat di mana nested routes (Home, About, Detail) akan di-render */}
      <main className="container mx-auto p-6 max-w-4xl">
        <Outlet />
      </main>
    </div>
  );
}
