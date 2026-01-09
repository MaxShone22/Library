const myLibrary = [];

// Book constructor
function Book(title, author, read) {
  this.id = crypto.randomUUID(); // unique ID
  this.title = title;
  this.author = author;
  this.read = read;
}

// Function to toggle read status
Book.prototype.toggleRead = function() {
  this.read = !this.read;
};

// Function to add a book to the library
function addBookToLibrary(title, author, read) {
  const newBook = new Book(title, author, read);
  myLibrary.push(newBook);
  displayBooks(); // update display
}

// Function to display books
function displayBooks() {
  const libraryDiv = document.getElementById('library'); //Grabs library container from html
  libraryDiv.innerHTML = ''; // Clears previous display

  // Loops through array to output updated content
  myLibrary.forEach(book => {
    // Creates book html class to format each book
    const bookCard = document.createElement('div');
    bookCard.className = 'book-card';
    bookCard.dataset.id = book.id;

    // Builds card in HTML for each book
    bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Read: ${book.read ? 'Yes' : 'No'}</p>
      <button class="toggleRead">Toggle Read</button>
      <button class="remove">Remove</button>
    `;

    // Outputs the card to the page
    libraryDiv.appendChild(bookCard);

    // Toggle read status
    bookCard.querySelector('.toggleRead').addEventListener('click', () => {
      book.toggleRead();
      displayBooks();
    });

    // Remove book
    bookCard.querySelector('.remove').addEventListener('click', () => {
      const index = myLibrary.findIndex(b => b.id === book.id);
      if (index !== -1) myLibrary.splice(index, 1);
      displayBooks();
    });
  });
}

// New Book button
document.getElementById('newBook').addEventListener('click', () => {
  const form = document.getElementById('bookForm');
  form.style.display = form.style.display === 'block' ? 'none' : 'block';
});

// Form submission
document.getElementById('bookForm').addEventListener('submit', (e) => {
  e.preventDefault(); // Prevents page refresh

  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const read = document.getElementById('read').checked;

  //Form validation
  if (!title || !author) {
    alert("Please fill in both title and author!");
    return;
  }

  addBookToLibrary(title, author, read);

  e.target.reset(); // Clears the form
});

addBookToLibrary("Harry Potter and the Philosopher's Stone", "J.K. Rowling", false);
addBookToLibrary("Lord of the Rings: The Fellowship of the Ring", "J.R.R. Tolkien", false);