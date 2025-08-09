import React, {  useEffect, useState } from 'react'
import { getDetailTodo, type Todo } from '../service/TodoService';

interface Props{
    id:number
}



const DisplayDetailTodo: React.FC<Props> = ({id}) => {

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const[todo,setTodo] = useState<Todo | null>(null)

    useEffect(()=>{
        async function getTodo(){
            try {
                const todo = await getDetailTodo(id);
                if(!todo){
                     setError("Todo not found");
                }
                else{
                    setTodo(todo)
                }
            }
            catch{
                setError("Failed to fetch")
            }
            finally
            {
                setLoading(false);
            }
        }
        getTodo();
    },[id])


 if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!todo) return null;

  return (
    <div style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Todo Details</h2>
      <p><strong>Title:</strong> {todo.title}</p>
      <p><strong>Category:</strong> {todo.category_name || "Uncategorized"}</p>
      <p><strong>Created At:</strong> {todo.created_at ? new Date(todo.created_at).toLocaleString() : "N/A"}</p>
      <p><strong>Finished At:</strong> {todo.finished_at ? new Date(todo.finished_at).toLocaleString() : "Not finished"}</p>
    </div>
  );
};


export default DisplayDetailTodo