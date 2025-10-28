const express = require('express');
const router = express.Router();
const Book = require('../models/Book_fizaan');

// Basic validation helper for incoming book data
function validateBookPayload(payload) {
  const errors = []
  if (!payload.title || String(payload.title).trim() === '') errors.push({ field: 'title', message: 'Title is required' })
  if (!payload.author || String(payload.author).trim() === '') errors.push({ field: 'author', message: 'Author is required' })
  if (!payload.genre || String(payload.genre).trim() === '') errors.push({ field: 'genre', message: 'Genre is required' })
  if (payload.price == null || isNaN(Number(payload.price))) errors.push({ field: 'price', message: 'Price is required and must be a number' })
  else if (Number(payload.price) < 0) errors.push({ field: 'price', message: 'Price must be >= 0' })
  if (payload.stock != null && (isNaN(Number(payload.stock)) || Number(payload.stock) < 0)) errors.push({ field: 'stock', message: 'Stock must be a non-negative number' })
  if (payload.publishedYear != null && (isNaN(Number(payload.publishedYear)) || Number(payload.publishedYear) < 0)) errors.push({ field: 'publishedYear', message: 'Published year must be a valid year' })
  return errors
}

// POST /api/books -> Add a new book
router.post('/', async (req, res, next) => {
  try {
    const errors = validateBookPayload(req.body)
    if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors })

    const book = new Book({
      title: req.body.title,
      author: req.body.author,
      genre: req.body.genre,
      price: Number(req.body.price),
      stock: req.body.stock != null ? Number(req.body.stock) : undefined,
      publishedYear: req.body.publishedYear != null ? Number(req.body.publishedYear) : undefined
    })
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    next(err)
  }
});

// GET /api/books -> Get all books (with optional search/filter)
router.get('/', async (req, res) => {
  try {
    const { q, genre, author } = req.query;
    const filter = {};
    if (genre) filter.genre = genre;
    if (author) filter.author = author;
    if (q) filter.$or = [
      { title: new RegExp(q, 'i') },
      { author: new RegExp(q, 'i') },
      { genre: new RegExp(q, 'i') }
    ];
    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/books/:id -> Update book details
router.put('/:id', async (req, res, next) => {
  try {
    const errors = validateBookPayload(req.body)
    if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors })

    const payload = {
      title: req.body.title,
      author: req.body.author,
      genre: req.body.genre,
      price: Number(req.body.price),
      stock: req.body.stock != null ? Number(req.body.stock) : undefined,
      publishedYear: req.body.publishedYear != null ? Number(req.body.publishedYear) : undefined
    }

    const book = await Book.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    next(err)
  }
});

// DELETE /api/books/:id -> Delete a book
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
