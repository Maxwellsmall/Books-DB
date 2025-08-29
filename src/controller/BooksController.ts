import express, { Response, Request } from "express";
import { booksModel } from "../model/BooksModel";

export const getAll = async (req: Request, res: Response) => {
  try {
    const getBooks = await booksModel.find();
    if (getBooks.length === 0) {
      res.status(404).json({ message: "No users in the database" });
      return;
    }
    res
      .status(200)
      .json({ message: "Users gotten successfully", data: getBooks });
  } catch (err: any) {
    res
      .status(500)
      .json({ message: "An error have occurred", err: err.message });
  }
};

export const createBook = async (req: Request, res: Response) => {
  try {
    const { author, title, yearPublished, category } = req.body;
    const findBook = await booksModel.findOne({
      title,
      author,
      category,
      yearPublished,
    });

    if (findBook) {
      res.status(400).json({ message: "Books already exist" });
      return;
    }

    const createNewBook = booksModel.create({
      author,
      title,
      yearPublished,
      category,
    });
    res
      .status(201)
      .json({ message: "Books created successfully", data: createNewBook });
  } catch (err: any) {
    res.status(500).json({ message: "An error have occurred" });
  }
};

export const getABook = async (req: Request, res: Response) => {
  try {
    const getBook = await booksModel.findById(req.params.id);

    if (!getBook) {
      res.status(404).json({ message: "Book not found" });
      return;
    }
    res.status(200).json({ message: "Book gotten successfully" , data: getBook});
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const updateBook = async (req: Request, res: Response) => {
  try {
    const { title, author, category, yearPublished } = req.body;

    const findBookToUpdate = await booksModel.findByIdAndUpdate(req.params.id);
    if (!findBookToUpdate) {
      res.status(404).json({ message: "Book not found" });
      return;
    }
    res
      .status(200)
      .json({ message: "Book updated sucessfully", data: findBookToUpdate });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred" });
  }
};

export const deleteABook = async (req: Request, res: Response) => {
  try {
    const deleteBook = await booksModel.findByIdAndDelete(req.params.id);
    if (!deleteBook) {
      res.status(404).json({ message: "Book not found to delete" });
      return;
    }
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const deleteAllBooks = async (req: Request, res: Response) => {
  try {
    await booksModel.deleteMany();
    res
      .status(200)
      .json({ message: "All books deleted successfully in the database" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred" });
  }
};
