type TodoItemProps = {
  id: number;
  text: string;
  completed: boolean;
  onToggle: (id: number) => void;
};

export default function TodoItem({
  id,
  text,
  completed,
  onToggle,
}: TodoItemProps) {
  return (
    <li
      onClick={() => onToggle(id)}
      style={{
        cursor: "pointer",
        padding: "8px",
        listStyle: "none",
        textDecoration: completed ? "line-through" : "none",
        color: completed ? "gray" : "white",
        backgroundColor: "#1a1a1a",
        margin: "4px 0",
        borderRadius: "4px",
      }}>
      {/* f. Short-circuit evaluation (&&) to display the check icon */}
      {completed && "✅ "}
      {text}
    </li>
  );
}
