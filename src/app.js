const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

app.use(express.json());

app.post("/signup", async (req, res) => {
  console.log(req.body);
  // Creating a new instance of User Model
  const user = new User(req.body);
  //   const user = new User({
  //     firstName: "Chandan",
  //     lastName: "Paswan",
  //     emailId: "chandan@gmail.com",
  //     password: "chandan@123",
  //   });

  try {
    await user.save();
    res.send("User Added Succesfully");
  } catch (err) {
    res.status(400).send("Error saving the user " + err.message);
  }
});

connectDB()
  .then(() => {
    console.log("Database Connection Established....");
    app.listen(7777, () => {
      console.log("server is succesfully listening on the port no 7777 ....");
    });
  })
  .catch((err) => {
    console.error("Database cannot be connected!");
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
