const express = require("express");
const validate = require("../middleware/validate");
const { validateNewMember } = require("../validators/members.validator");
const membersController = require("../controllers/members.controller");

const router = express.Router();

router.post("/", validate(validateNewMember), membersController.addMember);

module.exports = router;
