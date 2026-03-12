const express = require('express');
const router = express.Router();
const {
  addBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks
} = require('../controllers/bookController');

// Define search route before /:id to prevent "search" from being treated as an ID
router.get('/search', searchBooks);

router.route('/')
  .get(getBooks)
  .post(addBook);

router.route('/:id')
  .get(getBookById)
  .put(updateBook)
  .delete(deleteBook);

module.exports = router;
