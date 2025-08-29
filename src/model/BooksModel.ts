import mongoose from "mongoose";

export interface IBooks extends Document{
    title:string,
    yearPublished:string,
    author:string,
    category:string
}

const booksSchema = new mongoose.Schema<IBooks>({
    title: {type: String, required: true},
    yearPublished: {type: String, required: true},
    author: {type: String, required: true},
    category: {type: String, required: true}
})

export const booksModel = mongoose.model<IBooks>("myBooks", booksSchema)
