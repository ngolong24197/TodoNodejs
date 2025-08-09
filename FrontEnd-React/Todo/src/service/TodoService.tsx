const url = "http://localhost:3000";


export interface Todo {
  id: number;
  title: string;
  created_at: string | null;
  finished_at: string | null;
  category_name?: string | null;
}




export async function getTodos(): Promise<Todo[]> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: Todo[] = await response.json();
  return data;
}

export async function getDetailTodo(id:number): Promise<Todo>{
  const response = await fetch(`${url}/${id}`)
   if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data:Todo = await response.json();
  return data;
}


