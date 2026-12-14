const EMPTY = (value) => value === undefined || value === null || value === "";

function validateNewBook(body = {}) {
  const errors = [];
  const { title, author, isbn, published_year } = body;

  if (typeof title !== "string" || title.trim() === "") {
    errors.push("title is required");
  } else if (title.length > 255) {
    errors.push("title must be 255 characters or fewer");
  }

  if (typeof author !== "string" || author.trim() === "") {
    errors.push("author is required");
  } else if (author.length > 255) {
    errors.push("author must be 255 characters or fewer");
  }

  if (!EMPTY(isbn)) {
    if (typeof isbn !== "string" || !/^[0-9X-]{10,20}$/i.test(isbn)) {
      errors.push("isbn must be 10 to 20 digits");
    }
  }

  if (!EMPTY(published_year)) {
    const maxYear = new Date().getFullYear() + 1;
    if (
      !Number.isInteger(published_year) ||
      published_year < 1000 ||
      published_year > maxYear
    ) {
      errors.push(
        `published_year must be a whole number between 1000 and ${maxYear}`,
      );
    }
  }

  return errors;
}

module.exports = { validateNewBook };
