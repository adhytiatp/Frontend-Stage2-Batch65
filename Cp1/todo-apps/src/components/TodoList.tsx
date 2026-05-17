import { LoaderCircle } from "lucide-react";
import { useTodos } from "../context/TodoContext";
import { TodoItem } from "./TodoItem";

function TodoSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-3xl border border-slate-200 bg-slate-50 p-5"
        >
          <div className="h-5 w-1/3 rounded-full bg-slate-200" />
          <div className="mt-3 h-4 w-5/6 rounded-full bg-slate-200" />
          <div className="mt-2 h-4 w-2/3 rounded-full bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

export function TodoList() {
  const { filteredTodos, loading } = useTodos();

  if (loading.reading) {
    return <TodoSkeleton />;
  }

  if (filteredTodos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-6 py-14 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
          <LoaderCircle className="h-6 w-6 text-sky-500" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          Belum ada tugas di filter ini
        </h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
          Coba tambah to-do baru atau pindah filter untuk melihat tugas lain
          dari global state yang sama.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
