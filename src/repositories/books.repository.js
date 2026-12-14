const pool = require("../config/database");

async function findByIsbn(isbn) {
  const [rows] = await pool.query("SELECT id FROM books WHERE isbn = ?", [
    isbn,
  ]);
  return rows[0] || null;
}

async function create({ title, author, isbn, published_year }) {
  const [result] = await pool.query(
    "INSERT INTO books (title, author, isbn, published_year) VALUES (?, ?, ?, ?)",
    [title, author, isbn || null, published_year || null],
  );
  const [rows] = await pool.query("SELECT * FROM books WHERE id = ?", [
    result.insertId,
  ]);
  return rows[0];
}

module.exports = { findByIsbn, create };
