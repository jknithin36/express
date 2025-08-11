let books = [
  { id: 1, title: "Book One", author: "Author One" },
  { id: 2, title: "Book Two", author: "Author Two" },
];

const nextId = (arr) =>
  arr.length ? Math.max(...arr.map((x) => x.id)) + 1 : 1;

exports.createBook = (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Title and author are required" });
  }
  const newBook = { id: nextId(books), title, author };
  books.push(newBook);
  return res
    .status(201)
    .json({ message: "Data added successfully", data: newBook });
};

exports.getAllBooks = (req, res) => {
  if (books.length === 0) {
    return res.status(200).json({ message: "Library is empty", data: [] });
  }
  return res.status(200).json(books);
};

exports.getBook = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  return res.status(200).json(book);
};

exports.updateBook = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  const { title, author } = req.body;
  book.title = title ?? book.title;
  book.author = author ?? book.author;
  return res.status(200).json(book);
};

exports.deleteBook = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const exists = books.some((b) => b.id === id);
  if (!exists) {
    return res.status(404).json({ error: "Book not found" });
  }
  books = books.filter((b) => b.id !== id);
  return res.status(200).json({ message: "Book deleted successfully" });
};
