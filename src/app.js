const express = require("express");

const app = express();

// Request Handler
// app.use((req, res) => {
//   res.send("Hello from the server");
// });

// Request Handler with router hello
app.use("/hello", (req, res) => {
  res.send("Hello hello hello from the dshboard!");
});

app.listen(7777, () => {
  console.log("server is succesfully listening on the port no 7777 ....");
});


// Create a repository
//Initialise the repository
//node_modules, package.json, package-lock.json
//Install Express
// Create a server
//Listen to port no 7777
//Write request handlers for /test, /hello
//Install nodemon and update the scripts inside the package.json
// Difference between ^caret and ~tilde
// What are dependencies