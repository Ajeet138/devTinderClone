const express = require("express");

const app = express();

const { adminAuthor, userAuthor } = require("./middlewares/auth");

// app.use("/admin", adminAuthor);

// app.get("/user/:userId", (req, res) => {
//   console.log(req.params);
//   res.send({ firstName: "Ajeet", lastName: "Kumar" });
// });

// app.post("/user", (req, res) => {
//   res.send("Data succesfully added to the DB");
// });

// app.delete("/user", (req, res) => {
//   res.send("Data Deleted Succesfully");
// });
// // Request Handler with router hello
// // app.use("/hello", (req, res) => {
// //   res.send("Hello hello hello from the dshboard!");
// // });

// // Request Handler with router test
// // This will match all the http method API calls to /test
// app.use("/test", (req, res) => {
//   res.send("Hello this is the test router!");
// });

// Request Handler
// Anything that matches after this slash this route handler will handle this. That is why
// everything is going inside route handler
// This is wild card route
// app.use("/", (req, res) => {
//   res.send("Hello from the server");
// });

// Multiple Route Handlers

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("Route Handler 1!");
//     next();
//     // res.send("Response 1!");
//   },
//   (req, res, next) => {
//     console.log("Route Handler 2!");
//     // res.send("Response 2!");
//     next();
//   },
//   [(req, res, next) => {
//     console.log("Route Handler 3!");
//     // res.send("Response 3!");
//     next();
//   },
//   (req, res, next) => {
//     console.log("Route Handler 4!");
//     // res.send("Response 4!");
//     next();
//   }],
//   (req, res, next) => {
//     console.log("Route Handler 5!");
//     res.send("Response 5!");
//   },
// );

app.use("/", (err, req, res, next) => {
  if (err) {
    // Log your error
    res.status(500).send("something went wrong");
  }
});

app.get("/getUserData", (req, res) => {
//   try {
    throw new Error("hdjhjkhfs");

    res.send("User Data Sent");
//   } catch (err) {
//     res.status(500).send("Some error  contact support team ");
//   }
});

app.use("/", (err, req, res, next) => {
  if (err) {
    res.status(500).send("something went wrong");
  }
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
