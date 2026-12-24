const app = require("./app");
const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

// console.log("PORT:", process.env.PORT);
// console.log("MONGODB_URL:", !!process.env.MONGODB_URL);

const connectDB = require("./database");

const port = process.env.PORT || 5000;

const startSever = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`listening on port ${port}`);
    });
  } catch (error) {
    console.log(`Server start up failed: ${error}`);
    process.exit(1);
  }
};

startSever();
