const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

app.use(express.json());

// Get User By UserId
app.get("/user", async (req, res) => {
  const userId = req.body.userId;
  console.log("userId ", userId);
  try {
    const userEmail = await User.findById(userId);
    if (userEmail.length === 0) {
      res.status(404).send("User Not found");
    } else {
      res.send(userEmail);
    }
  } catch (error) {
    res.status(400).send("Something went wrong");
  }
});

// Feed API -- Get all user data from the database
app.get("/feed", async (req, res) => {
  try {
    const users = await User.find({});
    res.send(users);
  } catch (error) {
    res.status(400).send("Something went wrong");
  }
});

// Delete a user from the database
app.delete("/user", async (req, res) => {
  const userId = req.body.userId;
  try {
    const user = await User.findByIdAndDelete(userId);
    res.send("User Deleted Successfully");
  } catch (error) {
    res.status(400).send("Something went wrong");
  }
});

// Update data of the user
// app.patch("/user", async (req, res) => {
//   const userId = req.body.userId;
//   const data = req.body;
//   try {
//     const user = await User.findByIdAndUpdate({ _id: userId }, data, {
//       returnDocument: "after",
//     });
//     console.log("User ", user);
//     res.send("User Updated Successfully");
//   } catch (error) {
//     res.status(400).send("Something went wrong");
//   }
// });

// Update data of the user using email id
app.patch("/user", async (req, res) => {
  const emailId = req.body.email;
  const data = req.body;
  try {
    console.log("Hello ", req.body.email);
    await User.findOneAndUpdate({ emailId: emailId }, data);
    res.send("User Updated Successfully");
  } catch (error) {
    res.status(400).send("Something went wrong");
  }
});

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
