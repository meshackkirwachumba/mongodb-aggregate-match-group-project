const express = require("express");
const {
  createAuthor,
  createBook,
  getBookWithAuthor,
} = require("../controllers/book-controller");

const bookRouter = express.Router();

bookRouter.post("/author", createAuthor);
bookRouter.post("/book", createBook);
bookRouter.get("/book-author/:id", getBookWithAuthor);

module.exports = bookRouter;
