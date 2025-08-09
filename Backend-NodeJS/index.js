import express from "express";
import pg from "pg";
import cors from 'cors'
import { getTodo,getDetailTodo } from "./function/function.js";

const app = express();

app.use(cors())
const port = 3000;

app.get("/hello", (req, res) => {
  res.send("Hello world");
});

app.get("/", async (req, res) => {
  try {
    const todos = await getTodo();
    res.json(todos);
  } catch (error) {
    console.log("Error fetching todo ", error);
    res.status(500).send("Server error");
  }
});

app.get("/:id", async (req,res) =>{
  const id = parseInt(req.params.id);
  const todo = await getDetailTodo(id);
  res.json(todo)
})



app.listen(port, (req, res) => {
  console.log(`App is started on  port ${port}`);
});
