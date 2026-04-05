import { useState, useEffect } from "react";
import TodoList from "../components/todo/TodoList";

export default function TodoPage() {
  const [todos, setTodos] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=5",
        );
        const data = await response.json();
        setTodos(data);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(),
      title: inputValue,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInputValue("");
  };

  const handleToggle = (id: number) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const filteredTodos = todos.filter((t) =>
    t.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
  );

  return (
    <div style={{ maxWidth: "500px", margin: "auto", textAlign: "left" }}>
      {/* SECTION: PENCARIAN (Debounce & onChange) */}
      <div style={{ marginBottom: "20px" }}>
        <label>Cari Tugas (Debounced):</label>
        <input
          type="text"
          placeholder="Ketik untuk mencari..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} // Event onChange
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
        {searchTerm !== debouncedSearch && (
          <small>Menunggu berhenti mengetik...</small>
        )}
      </div>

      <hr />

      {/* SECTION: CONTROLLED FORM (Input & onSubmit) */}
      <form onSubmit={handleAddTodo} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Tambah tugas baru..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{ padding: "8px", width: "70%" }}
        />
        <button type="submit" style={{ padding: "8px", marginLeft: "5px" }}>
          Tambah
        </button>
      </form>

      {/* SECTION: LIST DATA */}
      <h3>Daftar Tugas</h3>
      {loading ? (
        <p>Memuat data dari API...</p>
      ) : (
        <TodoList
          todos={filteredTodos.map((t) => ({
            id: t.id,
            text: t.title,
            completed: t.completed,
          }))}
          onToggle={handleToggle}
        />
      )}
    </div>
  );
}
