const express = require("express");

const app = express();

const adminAuthor = app.use("/admin", (req, res, next) => {
  console.log("Admin auth is getting checked");
  const token = "xyz";
  const isAdminAuthorised = token === "xyz";
  if (!isAdminAuthorised) {
    res.status(401).send("Unautorised request");
  } else {
    next();
  }
});

const userAuthor = app.use("/", (req, res, next) => {
  console.log("User auth is getting checked");
  const token = "xyz";
  const isUserAuthorised = token === "xyz";
  if (!isUserAuthorised) {
    res.status(401).send("Unautorised request");
  } else {
    next();
  }
});

module.exports = {
  adminAuthor,
  userAuthor,
};
