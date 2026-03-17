class Book {
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  async addBook(book) {
    if (!book) throw new Error("Book not provided");
    this.books.push(book);
  }

  async removeBook(isbn) {
    let index = this.books.findIndex(b => b.isbn === isbn);
    if (index === -1) throw new Error("Book not found");
    this.books.splice(index, 1);
  }

  async displayCatalog() {
    this.books.forEach(b => {
      console.log(b.title, b.author, b.isbn);
    });
  }
}

async function runLibrary() {
  try {
    let lib = new Library();

    await lib.addBook(new Book("Harry Potter", "J.K. Rowling", 101));
    await lib.addBook(new Book("Clean Code", "Robert Martin", 102));
    await lib.addBook(new Book("AI and Neural networks"))

    await lib.displayCatalog();

    await lib.removeBook(102);

    console.log("After removing book:");
    await lib.displayCatalog();

  } catch (err) {
    console.log("Error:", err.message);
  }
}

runLibrary();