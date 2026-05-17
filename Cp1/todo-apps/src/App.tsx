import { useTodos, type TodoFilter } from "./context/TodoContext";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import { TodoStats } from "./components/TodoStats";

const filterTabs: Array<{ value: TodoFilter; label: string }> = [
  { value: "all", label: "Semua" },
  { value: "active", label: "Aktif" },
  { value: "completed", label: "Selesai" },
];

function App() {
  const { activeFilter, setActiveFilter } = useTodos();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_32%),linear-gradient(180deg,_#f8fafc_0%,_#eef4ff_42%,_#f8fafc_100%)] text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <TodoStats />

        <section className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
          <TodoForm />

          <Card className="border-white/60 bg-white/80 shadow-xl shadow-slate-200/60 backdrop-blur">
            <CardHeader className="gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <CardTitle className="text-2xl">Daftar To-Do</CardTitle>
                <CardDescription>
                  Lihat, edit, tandai selesai, dan hapus tugas dengan state
                  global yang sama.
                </CardDescription>
              </div>

              <div className="flex flex-wrap gap-2">
                {filterTabs.map((tab) => (
                  <Button
                    key={tab.value}
                    variant={activeFilter === tab.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveFilter(tab.value)}
                  >
                    {tab.label}
                  </Button>
                ))}
              </div>
            </CardHeader>

            <CardContent className="p-4 sm:p-6">
              <TodoList />
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}

export default App;
