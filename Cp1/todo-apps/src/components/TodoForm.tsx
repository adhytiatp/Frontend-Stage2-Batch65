import { useState, type ChangeEvent, type FormEvent } from "react";
import { LoaderCircle, Plus } from "lucide-react";
import { useTodos, type TodoFormValues } from "../context/TodoContext";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const initialForm: TodoFormValues = {
  title: "",
  description: "",
  priority: "Medium",
};

export function TodoForm() {
  const { createTodo, loading } = useTodos();
  const [form, setForm] = useState<TodoFormValues>(initialForm);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.title.trim()) {
      return;
    }

    await createTodo(form);
    setForm(initialForm);
  }

  return (
    <Card className="border-0 bg-slate-950 text-slate-50 shadow-glow">
      <CardHeader className="space-y-3">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-100">
          Controlled Form
        </div>
        <CardTitle className="text-2xl">
          Tambah to-do baru ke global state.
        </CardTitle>
        <CardDescription className="text-slate-300">
          Form ini menggunakan local component state, lalu datanya dikirim ke
          React Context saat submit.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="title">
              Judul tugas
            </label>
            <Input
              id="title"
              name="title"
              placeholder="Contoh: Tambahkan fitur edit inline"
              value={form.title}
              onChange={handleChange}
              className="border-white/10 bg-white/5 text-white placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-2">
            <label
              className="text-sm font-medium text-slate-200"
              htmlFor="description"
            >
              Deskripsi
            </label>
            <Textarea
              id="description"
              name="description"
              placeholder="Tuliskan detail pekerjaan atau catatan singkat..."
              value={form.description}
              onChange={handleChange}
              className="min-h-[140px] border-white/10 bg-white/5 text-white placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-2">
            <label
              className="text-sm font-medium text-slate-200"
              htmlFor="priority"
            >
              Prioritas
            </label>
            <select
              id="priority"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="flex h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
            >
              <option className="text-slate-900" value="High">
                High
              </option>
              <option className="text-slate-900" value="Medium">
                Medium
              </option>
              <option className="text-slate-900" value="Low">
                Low
              </option>
            </select>
          </div>

          <Button
            type="submit"
            className="w-full bg-white text-slate-950 hover:bg-slate-100"
            disabled={loading.creating || !form.title.trim()}
          >
            {loading.creating ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Tambah To-Do
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
