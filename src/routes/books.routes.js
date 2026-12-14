const express = require("express");
const validate = require("../middleware/validate");
const { validateNewBook } = require("../validators/books.validator");
const booksController = require("../controllers/books.controller");

const router = express.Router();

router.post("/", validate(validateNewBook), booksController.addBook);

module.exports = router;
