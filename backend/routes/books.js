// const express = require('express');
// const router = express.Router();
// const Book = require('../models/Book');

// // Get all books
// router.get('/', async (req, res) => {
//   try {
//     const books = await Book.find();
//     res.json(books);
//   } catch(err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Add a book
// router.post('/', async (req, res) => {
//   try {
//     const book = new Book(req.body);
//     await book.save();
//     res.json(book);
//   } catch(err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// GET all books
router.get('/', async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// POST add a new book
router.post('/', async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

// DELETE book by id
router.delete('/:id', async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: 'Book deleted' });
});

module.exports = router;
