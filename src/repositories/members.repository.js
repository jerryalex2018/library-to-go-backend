const pool = require("../config/database");

async function findByMemberNumber(memberNumber) {
  const [rows] = await pool.query(
    "SELECT id FROM members WHERE member_number = ?",
    [memberNumber],
  );
  return rows[0] || null;
}

async function create({ member_number, full_name, email, member_type }) {
  const [result] = await pool.query(
    "INSERT INTO members (member_number, full_name, email, member_type) VALUES (?, ?, ?, ?)",
    [member_number, full_name, email || null, member_type],
  );
  const [rows] = await pool.query("SELECT * FROM members WHERE id = ?", [
    result.insertId,
  ]);
  return rows[0];
}

module.exports = { findByMemberNumber, create };
