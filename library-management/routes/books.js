const express = require('express');
const router = express.Router();

// 🔹 In-memory data (10 rows, 5 columns)
let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", category: "Programming", year: 2008 },
  { id: 2, title: "Atomic Habits", author: "James Clear", category: "Self-Help", year: 2018 },
  { id: 3, title: "The Pragmatic Programmer", author: "Andy Hunt", category: "Programming", year: 1999 },
  { id: 4, title: "Deep Work", author: "Cal Newport", category: "Productivity", year: 2016 },
  { id: 5, title: "You Don't Know JS", author: "Kyle Simpson", category: "Programming", year: 2015 },
  { id: 6, title: "Think Like a Monk", author: "Jay Shetty", category: "Self-Help", year: 2020 },
  { id: 7, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", category: "Finance", year: 1997 },
  { id: 8, title: "Ikigai", author: "Héctor García", category: "Lifestyle", year: 2016 },
  { id: 9, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", year: 1988 },
  { id: 10, title: "Wings of Fire", author: "A.P.J Abdul Kalam", category: "Biography", year: 1999 }
];


// 🔹 READ ALL
router.get('/books', (req, res) => {
  res.json(books);
});


// 🔹 READ BY ID
router.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  book ? res.json(book) : res.status(404).json({ message: "Book not found" });
});


// 🔹 CREATE
router.post('/books', (req, res) => {
  const { title, author, category, year } = req.body;

  const newBook = {
    id: books.length + 1,
    title,
    author,
    category,
    year
  };

  books.push(newBook);
  res.status(201).json(newBook);
});


// 🔹 UPDATE MULTIPLE COLUMNS (Single Row)
router.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id == req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  Object.assign(book, req.body); // ✅ updates multiple columns
  res.json(book);
});


// 🔹 BULK UPDATE (Multiple Rows & Columns)
router.put('/books', (req, res) => {
  const updates = req.body; // array of updates

  updates.forEach(update => {
    const book = books.find(b => b.id === update.id);
    if (book) {
      Object.assign(book, update);
    }
  });

  res.json({
    message: "Bulk update successful",
    updatedRecords: updates.length
  });
});


// 🔹 DELETE
router.delete('/books/:id', (req, res) => {
  books = books.filter(b => b.id != req.params.id);
  res.json({ message: "Book deleted successfully" });
});

module.exports = router;
