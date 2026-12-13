const membersRepository = require("../repositories/members.repository");

async function addMember(data) {
  const existing = await membersRepository.findByMemberNumber(
    data.member_number,
  );
  if (existing) {
    const err = new Error("Member number already exists");
    err.status = 409;
    throw err;
  }
  return membersRepository.create(data);
}

module.exports = { addMember };
