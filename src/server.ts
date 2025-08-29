import express, { Express } from "express";
import { connection } from "./config/Database";
import "dotenv/config";
import { bookRouter } from "./routes/BooksRoutes";

const app: Express = express();
app.use(express.json());
const PORT = process.env.PORT;
connection();

app.use("/api", bookRouter)

app.listen(PORT, () => {
  console.log(`our port is here http://localhost:${PORT}`, new Date().toString());
});
