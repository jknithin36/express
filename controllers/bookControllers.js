let books = [
  { id: 1, title: "Book One", author: "Author One" },
  { id: 2, title: "Book Two", author: "Author Two" },
];
exports.createBook = (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Title and Author is Required" });
  }

  const newBook = { id: books.length + 1, title: title, author: author };
  books.push(newBook);
  res.status(201).json({ message: "Data Added Successfully", data: newBook });
};

exports.getAllBooks = (req, res) => {
  if (books.length === 0) {
    res.status(200).json({ message: "Library is Empty", data: [] });
  }
  res.status(200).json(books);
};

exports.getBook = (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id));

  if (!book) {
    return res.status(404).json({ error: "Book not Found" });
  }

  res.status(200).json(book);
};

exports.updateBook = (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not Found" });
  }

  const { title, author } = req.body;
  book.title = title || book.title;
  book.author = author || book.author;
  res.status(200).json(book);
};

exports.deleteBook = (req, res) => {
  books = books.filter((b) => b.id === parseInt(req.params.id));
  res.json({ message: "Book deleted Succesfully" });
};
