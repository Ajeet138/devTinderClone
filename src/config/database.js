const mongoose = require("mongoose");

// This url is to connect to the cluster
// It returns a promise without async await, so we have to wrap it using async await

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://ajeetk231_db_user:3XaUob8o8EbN4gxf@namastenode.nc4kcx4.mongodb.net/devTinder",
  );
};

module.exports = connectDB;


