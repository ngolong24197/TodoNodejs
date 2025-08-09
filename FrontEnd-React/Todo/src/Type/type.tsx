import type { FC } from "react";
import type { Todo } from "../service/TodoService";





const formatDate = (dateString?: string | null) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("default", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};


export const TodoItem: FC<{ todo: Todo }> = ({ todo }) => (
  <li className="todo-item">
    <strong>Title:</strong> {todo.title} <br />
    <strong>Category:</strong> {todo.category_name || "Uncategorized"} <br />
    <strong>Created At:</strong>{" "}
    <time dateTime={todo.created_at ?? undefined}>{formatDate(todo.created_at)}</time>
    <br />
    <strong>Finished At:</strong>{" "}
    {todo.finished_at ? (
      <time dateTime={todo.finished_at}>{formatDate(todo.finished_at)}</time>
    ) : (
      "Not finished"
    )}
  </li>
);