const MEMBER_TYPES = ["student", "staff"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateNewMember(body = {}) {
  const errors = [];
  const { member_number, full_name, email, member_type } = body;

  if (
    !member_number ||
    typeof member_number !== "string" ||
    member_number.trim() === ""
  ) {
    errors.push("member_number is required");
  } else if (member_number.length > 20) {
    errors.push("member_number must be 20 characters or fewer");
  }

  if (!full_name || typeof full_name !== "string" || full_name.trim() === "") {
    errors.push("full_name is required");
  } else if (full_name.length > 255) {
    errors.push("full_name must be 255 characters or fewer");
  }

  if (email !== undefined && email !== null && email !== "") {
    if (typeof email !== "string" || !EMAIL_PATTERN.test(email)) {
      errors.push("email must be a valid email address");
    } else if (email.length > 255) {
      errors.push("email must be 255 characters or fewer");
    }
  }

  if (!MEMBER_TYPES.includes(member_type)) {
    errors.push("member_type must be either student or staff");
  }

  return errors;
}

module.exports = { validateNewMember };
