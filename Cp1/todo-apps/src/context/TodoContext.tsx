import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

export type TodoPriority = "High" | "Medium" | "Low";
export type TodoPendingState = "idle" | "creating" | "updating" | "deleting";
export type TodoFilter = "all" | "active" | "completed";

export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: TodoPriority;
  completed: boolean;
  pendingState: TodoPendingState;
  createdAt: string;
  updatedAt: string;
}

export interface TodoFormValues {
  title: string;
  description: string;
  priority: TodoPriority;
}

type TodoUpdateValues = Partial<TodoFormValues> & {
  completed?: boolean;
};

interface LoadingState {
  reading: boolean;
  creating: boolean;
  updating: boolean;
  deleting: boolean;
}

interface TodoSummary {
  total: number;
  completed: number;
  active: number;
  pending: number;
  completionRate: number;
}

interface TodoContextValue {
  todos: Todo[];
  filteredTodos: Todo[];
  activeFilter: TodoFilter;
  setActiveFilter: Dispatch<SetStateAction<TodoFilter>>;
  summary: TodoSummary;
  loading: LoadingState;
  createTodo: (values: TodoFormValues) => Promise<void>;
  updateTodo: (id: string, nextValues: TodoUpdateValues) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
}

type StoredTodo = Omit<Todo, "pendingState"> & {
  pendingState?: TodoPendingState;
};

const TodoContext = createContext<TodoContextValue | null>(null);

const STORAGE_KEY = "checkpoint-1-todos";
const API_DELAY = 700;

const seedTodos: Todo[] = [
  {
    id: "todo-1",
    title: "Buat Context dan Provider",
    description: "Siapkan global state agar semua komponen bisa akses daftar to-do.",
    priority: "High",
    completed: true,
    pendingState: "idle",
    createdAt: "2026-05-17T08:00:00.000Z",
    updatedAt: "2026-05-17T08:45:00.000Z",
  },
  {
    id: "todo-2",
    title: "Implement CRUD operation",
    description: "Tambahkan create, read, update, dan delete menggunakan state React.",
    priority: "Medium",
    completed: false,
    pendingState: "idle",
    createdAt: "2026-05-17T09:00:00.000Z",
    updatedAt: "2026-05-17T09:00:00.000Z",
  },
  {
    id: "todo-3",
    title: "Tambahkan optimistic update",
    description: "Perubahan UI harus langsung tampil tanpa menunggu simulasi API selesai.",
    priority: "Low",
    completed: false,
    pendingState: "idle",
    createdAt: "2026-05-17T09:15:00.000Z",
    updatedAt: "2026-05-17T09:15:00.000Z",
  },
];

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function sanitizeTodos(todos: StoredTodo[]): Todo[] {
  return todos.map(({ pendingState, ...todo }) => ({
    ...todo,
    pendingState: pendingState ?? "idle",
  }));
}

function readTodosFromStorage(): Todo[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return seedTodos;
  }

  try {
    return sanitizeTodos(JSON.parse(raw) as StoredTodo[]);
  } catch {
    return seedTodos;
  }
}

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [activeFilter, setActiveFilter] = useState<TodoFilter>("all");
  const [loading, setLoading] = useState<LoadingState>({
    reading: true,
    creating: false,
    updating: false,
    deleting: false,
  });
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      setLoading((current) => ({ ...current, reading: true }));
      await wait(900);

      if (cancelled) {
        return;
      }

      startTransition(() => {
        setTodos(readTodosFromStorage());
        setLoading((current) => ({ ...current, reading: false }));
        setIsReady(true);
      });
    }

    void bootstrap();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const persistentTodos: StoredTodo[] = todos.map(({ pendingState, ...todo }) => ({
      ...todo,
      pendingState: pendingState === "deleting" ? "idle" : pendingState,
    }));

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persistentTodos));
  }, [isReady, todos]);

  const filteredTodos = useMemo(() => {
    switch (activeFilter) {
      case "active":
        return todos.filter((todo) => !todo.completed);
      case "completed":
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [activeFilter, todos]);

  const summary = useMemo<TodoSummary>(() => {
    const completed = todos.filter((todo) => todo.completed).length;
    const pending = todos.filter((todo) => todo.pendingState !== "idle").length;

    return {
      total: todos.length,
      completed,
      active: todos.length - completed,
      pending,
      completionRate:
        todos.length === 0 ? 0 : Math.round((completed / todos.length) * 100),
    };
  }, [todos]);

  async function createTodo(values: TodoFormValues) {
    const timestamp = new Date().toISOString();
    const tempId = `temp-${Date.now()}`;
    const optimisticTodo: Todo = {
      id: tempId,
      title: values.title.trim(),
      description: values.description.trim(),
      priority: values.priority,
      completed: false,
      pendingState: "creating",
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    setLoading((current) => ({ ...current, creating: true }));
    setTodos((current) => [optimisticTodo, ...current]);

    await wait(API_DELAY);

    startTransition(() => {
      setTodos((current) =>
        current.map((todo) =>
          todo.id === tempId
            ? {
                ...todo,
                id: `todo-${Date.now()}`,
                pendingState: "idle",
              }
            : todo,
        ),
      );
      setLoading((current) => ({ ...current, creating: false }));
    });
  }

  async function updateTodo(id: string, nextValues: TodoUpdateValues) {
    const timestamp = new Date().toISOString();

    setLoading((current) => ({ ...current, updating: true }));
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              ...nextValues,
              title: nextValues.title?.trim() ?? todo.title,
              description:
                nextValues.description !== undefined
                  ? nextValues.description.trim()
                  : todo.description,
              pendingState: "updating",
              updatedAt: timestamp,
            }
          : todo,
      ),
    );

    await wait(API_DELAY);

    startTransition(() => {
      setTodos((current) =>
        current.map((todo) =>
          todo.id === id ? { ...todo, pendingState: "idle" } : todo,
        ),
      );
      setLoading((current) => ({ ...current, updating: false }));
    });
  }

  async function deleteTodo(id: string) {
    setLoading((current) => ({ ...current, deleting: true }));
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, pendingState: "deleting" } : todo,
      ),
    );

    await wait(API_DELAY);

    startTransition(() => {
      setTodos((current) => current.filter((todo) => todo.id !== id));
      setLoading((current) => ({ ...current, deleting: false }));
    });
  }

  const value: TodoContextValue = {
    todos,
    filteredTodos,
    activeFilter,
    setActiveFilter,
    summary,
    loading,
    createTodo,
    updateTodo,
    deleteTodo,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodos() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodos must be used within a TodoProvider");
  }

  return context;
}
