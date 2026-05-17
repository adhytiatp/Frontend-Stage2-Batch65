import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Check,
  LoaderCircle,
  MoreHorizontal,
  Pencil,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  useTodos,
  type Todo,
  type TodoFormValues,
  type TodoPriority,
} from "../context/TodoContext";
import { formatRelativeDate } from "../lib/utils";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const priorityStyles: Record<TodoPriority, string> = {
  High: "border-rose-200 bg-rose-50 text-rose-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  Low: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const { updateTodo, deleteTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [editForm, setEditForm] = useState<TodoFormValues>({
    title: todo.title,
    description: todo.description,
    priority: todo.priority,
  });

  const isBusy = todo.pendingState !== "idle";

  function handleEditChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setEditForm((current) => ({
      ...current,
      [name]: name === "priority" ? (value as TodoPriority) : value,
    }));
  }

  async function handleToggleComplete() {
    await updateTodo(todo.id, { completed: !todo.completed });
  }

  function openEditMode() {
    setEditForm({
      title: todo.title,
      description: todo.description,
      priority: todo.priority,
    });
    setIsMenuOpen(false);
    setIsEditing(true);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editForm.title.trim()) {
      return;
    }

    await updateTodo(todo.id, editForm);
    setIsEditing(false);
  }

  async function handleDelete() {
    setIsMenuOpen(false);
    await deleteTodo(todo.id);
  }

  return (
    <article
      className={`rounded-[26px] border p-5 transition-all duration-300 ${
        todo.pendingState === "deleting"
          ? "scale-[0.99] border-red-100 bg-red-50/70 opacity-75"
          : todo.completed
            ? "border-emerald-100 bg-emerald-50/60"
            : "border-slate-200 bg-white"
      }`}
    >
      {isEditing ? (
        <form className="space-y-4" onSubmit={handleSave}>
          <div className="grid gap-4 md:grid-cols-[1fr_140px]">
            <Input
              name="title"
              value={editForm.title}
              onChange={handleEditChange}
              placeholder="Judul tugas"
            />
            <select
              name="priority"
              value={editForm.priority}
              onChange={handleEditChange}
              className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <Textarea
            name="description"
            value={editForm.description}
            onChange={handleEditChange}
            placeholder="Deskripsi tugas"
            className="min-h-[110px]"
          />

          <div className="flex flex-wrap justify-end gap-2">
            <Button
              variant="ghost"
              onClick={() => setIsEditing(false)}
              disabled={isBusy}
            >
              <X className="h-4 w-4" />
              Batal
            </Button>
            <Button type="submit" disabled={isBusy || !editForm.title.trim()}>
              {todo.pendingState === "updating" ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Menyimpan...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Simpan
                </>
              )}
            </Button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={priorityStyles[todo.priority]}>
                  {todo.priority}
                </Badge>
                <Badge
                  className={
                    todo.completed
                      ? "border-emerald-200 bg-emerald-100 text-emerald-700"
                      : "border-slate-200 bg-slate-100 text-slate-700"
                  }
                >
                  {todo.completed ? "Completed" : "In Progress"}
                </Badge>
                {todo.pendingState !== "idle" && (
                  <Badge className="border-sky-200 bg-sky-100 text-sky-700">
                    {todo.pendingState === "creating" && "Creating..."}
                    {todo.pendingState === "updating" && "Updating..."}
                    {todo.pendingState === "deleting" && "Deleting..."}
                  </Badge>
                )}
              </div>

              <div>
                <h3
                  className={`text-xl font-semibold ${
                    todo.completed ? "text-emerald-900 line-through" : "text-slate-950"
                  }`}
                >
                  {todo.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  {todo.description || "Tidak ada deskripsi tambahan."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span>Dibuat: {formatRelativeDate(todo.createdAt)}</span>
                <span>Update terakhir: {formatRelativeDate(todo.updatedAt)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-start gap-2">
              <Button
                variant={todo.completed ? "secondary" : "outline"}
                size="sm"
                onClick={handleToggleComplete}
                disabled={isBusy}
              >
                {todo.pendingState === "updating" ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <Check className="h-4 w-4" />
                )}
                {todo.completed ? "Batalkan" : "Selesai"}
              </Button>
              <div className="relative">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsMenuOpen((current) => !current)}
                  disabled={isBusy}
                  aria-label="Buka menu aksi"
                  aria-expanded={isMenuOpen}
                >
                  {todo.pendingState === "deleting" ? (
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                  ) : (
                    <MoreHorizontal className="h-4 w-4" />
                  )}
                </Button>

                {isMenuOpen && !isBusy ? (
                  <div className="absolute right-0 top-12 z-10 w-40 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/80">
                    <button
                      type="button"
                      onClick={openEditMode}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={handleDelete}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                      Hapus
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
