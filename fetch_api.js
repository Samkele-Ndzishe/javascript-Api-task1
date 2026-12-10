// 1. Store the base URL in a constant
const main_url = 'https://matthew-dean-brown.github.io/lifechoices_api';

// Helper: fetch a URL, check it worked, return the JSON
async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  return response.json();
}

// 2. fetch() with .then()
fetch(main_url)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    console.log('Books (.then):', data.books); // data.books, not data
  })
  .catch((error) => {
    console.error('Friendly error: could not load books.', error.message);
  });

// 3. The same request with async/await
async function fetchBooks() {
  try {
    const data = await getJson(main_url);
    console.log('Books (async/await):', data.books);
    return data.books;
  } catch (error) {
    console.error('Friendly error: could not load books.', error.message);
  }
}

// 4 + 5. Single book by id, with error handling
async function fetchBookById(id) {
  try {
    const data = await getJson(main_url);
    const book = data.books.find((b) => b.id === Number(id));
    if (!book) {
      throw new Error(`Book ${id} was not found`);
    }
    console.log(`Title: ${book.title}, Year: ${book.year}`);
    return book;
  } catch (error) {
    console.error(`Friendly error: could not load book ${id}.`, error.message);
  }
}

// 6. Authors and members at the same time with Promise.all()
async function fetchBoth() {
  try {
    // Same URL twice only because this API serves everything at one address.
    // If you have separate authors/members URLs, put them here instead.
    const [authorsData, membersData] = await Promise.all([
      getJson(main_url),
      getJson(main_url),
    ]);
    console.log('Authors:', authorsData.authors);
    console.log('Members:', membersData.members);
    return { authors: authorsData.authors, members: membersData.members };
  } catch (error) {
    console.error('Friendly error: could not load authors and members.', error.message);
  }
}

fetchBooks();
fetchBookById(1);    // logs: Title: Purple Hibiscus, Year: 2003
fetchBookById(999);  // triggers the error branch
fetchBoth();