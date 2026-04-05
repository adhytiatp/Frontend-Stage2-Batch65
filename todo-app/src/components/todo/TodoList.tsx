import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: { id: number; text: string; completed: boolean }[];
  onToggle: (id: number) => void;
};

export default function TodoList({ todos, onToggle }: TodoListProps) {
  return (
    <ul style={{ padding: 0 }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          text={todo.text}
          completed={todo.completed}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
