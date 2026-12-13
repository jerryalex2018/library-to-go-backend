const membersService = require("../services/members.service");

async function addMember(req, res, next) {
  try {
    const member = await membersService.addMember(req.body);
    res.status(201).json({ data: member });
  } catch (err) {
    next(err);
  }
}

module.exports = { addMember };
