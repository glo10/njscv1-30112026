const express = require("express");
const { findAll, findOne } = require("../controllers/users-controller");
const { checkLoginMiddleware } = require("../middlewares/users-middleware");
const router = express.Router();

router.get("/", findAll);
router.get("/:login", checkLoginMiddleware,  findOne);

module.exports = router;
