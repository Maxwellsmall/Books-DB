import express, { Router } from "express";
import {
  createBook,
  updateBook,
  getABook,
  getAll,
  deleteABook,
  deleteAllBooks,
} from "../controller/BooksController";

export const bookRouter: Router = express.Router();

bookRouter.get("/getAll", getAll);
bookRouter.get("/getABook/:id", getABook);
bookRouter.post("/createBooks", createBook);
bookRouter.patch("/updateBook/:id", updateBook);
bookRouter.delete("/deleteABook/:id", deleteABook);
bookRouter.delete("/deleteAllBooks", deleteAllBooks);
