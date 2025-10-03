const myLibrary = [];

function Book(title, author, noOfPages, readOrNot) {
  this.title = title;
  this.author = author;
  this.noOfPages = noOfPages;
  this.readOrNot = readOrNot;
  this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, noOfPages, readOrNot) {
  const Book1 = new Book(title, author, noOfPages, readOrNot);
  myLibrary.push(Book1);
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("Spider-Man", "Stan Lee", 281, true);

const cardTitle = document.getElementById("title");
const cardAuthor = document.getElementById("author");
const cardPages = document.getElementById("pages");
const cardProgress = document.getElementById("readOrNot");

const deleteCard = document.getElementById("delete");
const books = document.getElementById("books");

const submitBook = document.getElementById("submit");
const titleValue = document.getElementById("titleInput").value;
const authorValue = document.getElementById("authorInput").value;
const pagesValue = document.getElementById("pagesInput").value;
const statusValue = document.getElementById("statusInput").value === "yes";

// submit function
submitBook.addEventListener("click", (e) => {
  e.preventDefault();

  const titleInput = document.getElementById("titleInput");
  const authorInput = document.getElementById("authorInput");
  const pagesInput = document.getElementById("pagesInput");
  const statusInput = document.getElementById("statusInput");

  const titleValue = titleInput.value.trim();
  const authorValue = authorInput.value.trim();
  const pagesValue = pagesInput.value.trim();
  const statusValue = statusInput.value === "yes";

  // Check if any field is empty
  if (!titleValue || !authorValue || !pagesValue) {
    alert("Please fill in all fields before adding a book!");
    return; // stop the function if validation fails
  }

  // Add book to library
  addBookToLibrary(titleValue, authorValue, pagesValue, statusValue);
  display();

  // Clear inputs after successful submission
  titleInput.value = "";
  authorInput.value = "";
  pagesInput.value = "";
  statusInput.value = "yes"; // reset to default option if you want
});

function display() {
  books.innerHTML = "";
  myLibrary.forEach((book) => {
    let newCard = document.createElement("div");
    let titleP = document.createElement("p");
    titleP.innerText = `📖 Title: ${book.title}`;
    let authorP = document.createElement("p");
    authorP.innerText = `✍️ Author: ${book.author}`;
    let pagesP = document.createElement("p");
    pagesP.innerText = `📄 Pages: ${book.noOfPages}`;
    let progressP = document.createElement("p");
    progressP.innerText = `📚 Status: ${book.readOrNot ? "Read" : "Not Read"}`;
    progressP.className = book.readOrNot ? "read" : "notRead"; // set class

    // Create the button container
    let btnContainer = document.createElement("div");
    btnContainer.classList.add("bookBtn");

    let readOrNotBtn = document.createElement("button");
    readOrNotBtn.innerText = "Change Status";
    readOrNotBtn.classList.add("status");
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete Book";
    deleteBtn.classList.add("delete");

    // Append buttons to the container
    btnContainer.appendChild(readOrNotBtn);
    btnContainer.appendChild(deleteBtn);

    // Append everything to the card
    newCard.append(titleP, authorP, pagesP, progressP, btnContainer);
    newCard.classList.add("card");
    books.appendChild(newCard);

    readOrNotBtn.addEventListener("click", () => {
      book.readOrNot = !book.readOrNot; // toggle status
      progressP.innerText = `📚 Status: ${
        book.readOrNot ? "Read" : "Not Read"
      }`;
      progressP.className = book.readOrNot ? "read" : "notRead"; // update class
    });

    deleteBtn.addEventListener("click", () => {
      books.removeChild(newCard);
    });
  });
}

display();
