import { useEffect, useState, type FC } from "react";
import { getTodos, type Todo } from "../service/TodoService";
import { TodoItem } from "../Type/type";



const DisplayTodo: FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getTodos();
        setTodos(data);
      } catch (e) {
        setError("Failed to load todos. Please try again later.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <div className="message">Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!todos.length) return <div className="message">No todos found</div>;

  return (
    <section className="todo-list-container" style={{ padding: "2rem" }}>
      <h1 className="heading">Todo List</h1>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </section>
  );
};

export default DisplayTodo;
