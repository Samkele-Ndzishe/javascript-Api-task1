const main_url = 'https://matthew-dean-brown.github.io/lifechoices_api';

// 1. Using fetch() and .then()
// fetch(`${main_url}/books.json`)
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }
//     return response.json();
//   })
//   .then((books) => {
//     console.log("Books (.then):", books);
//   })
//   .catch((error) => {
//     console.error("Can't fetch book:", error);
//   });

// 2. Using async/await
// async function fetchBooks() {
//   try {
//     const response = await fetch(`${main_url}/books.json`);
//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }
//     const books = await response.json();
//     console.log("Books (async/await):", books);
//     return books;
//   } catch (error) {
//     console.error("Error fetching books:", error);
//   }
// }

// fetchBooks(4);

// async function fetchBookById(id) {
//   try {
//     const response = await fetch(`${main_url}/books.json`);
//     if (!response.ok) {
//       throw new Error(`Request failed with status ${response.status}`);
//     }

//     const data = await response.json();

    // The API may return the books directly or under a `books` property.
//     const books = Array.isArray(data) ? data : data.books;

//     if (!Array.isArray(books)) {
//       throw new Error("Expected a books array in the response");
//     }

//     const book = books.find((item) => String(item.id) === String(id));

//     if (!book) {
//       throw new Error(`Book with ID ${id} was not found`);
//     }

//     console.log(`${book.title} (${book.year})`);
//     return book;
//   } catch (error) {
//     console.error(
//       `Unable to load book #${id}. Please check the ID and try again.`,
//       error.message,
//     );
//   }
// }

// fetchBookById('2');

// 4. Check response.ok and throw on failure (test /books/999)
// async function getBookSafe(id) {
//   try {
//     const response = await fetch(`${main_url}/books/${id}.json`);
//     if (!response.ok) {
//       throw new Error(`Request failed with status ${response.status}`);
//     }
//     const book = await response.json();
//     console.log(book);
//     return book;
//   } catch (error) {
//     console.error('Friendly error: Could not load that book. ' + error.message);
//   }
// }

// getBookSafe(5);

// 5. Fetch authors and members at the same time with Promise.all()
// async function fetchboth() {
//   try {
//     const [authorsResponse, membersResponse] = await Promise.all([
//       fetch(`${main_url}/authors.json`),
//       fetch(`${main_url}/members.json`),
//     ]);

//     if (!authorsResponse.ok || !membersResponse.ok) {
//       throw new Error('One or more requests failed');
//     }

//     const authors = await authorsResponse.json();
//     const members = await membersResponse.json();

//     console.log('Authors:', authors);
//     console.log('Members:', members);

//     return { authors, members };
//   } catch (error) {
//     console.error('Friendly error: Could not load authors and members. ' + error.message);
//   }
// }

// fetchboth();