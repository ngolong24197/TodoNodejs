import pg from "pg";

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "Todo_NodeJs",
  password: "160101",
  port: 5432,
});

db.connect()
  .then(() => console.log("Connected to PostgreSQL database"))
  .catch((err) => console.error("Connection error", err.stack));

export async function getTodo() {
  const result =
    await db.query(`SELECT todo.id, todo.title, todo.created_at, todo.finished_at, categories.category_name
                    FROM todo
                    LEFT JOIN categories ON todo.categories_id = categories.id
                    ORDER BY todo.id;
                    `);
  return result.rows;
}


export async function getDetailTodo(id){
    const result = await db.query(`SELECT todo.id, todo.title, todo.created_at, todo.finished_at, categories.category_name
    FROM todo
    LEFT JOIN categories ON todo.categories_id = categories.id
    WHERE todo.id = $1
    LIMIT 1;`,[id])
    console.log(result)
   return result.rows[0] || null;
}


// export async function endConnection(){
//     db.end()
// }

