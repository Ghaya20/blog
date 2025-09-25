const mongoose = require("mongoose");

async function getDatabase() {
  await mongoose
    .connect("mongodb://localhost:27017/blog")
    .then(() => {
      console.log("Db connected");
    })
    .catch((err) => {
      console.log("DB not connected", err);
    });
}
module.exports = { getDatabase };
