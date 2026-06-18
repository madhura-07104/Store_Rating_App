require("dotenv").config();

const app = require("./app");
const db = require("./config/db");

const PORT = process.env.PORT || 5000;

db.getConnection()
  .then((connection) => {
    console.log("MySQL Connected Successfully");
    connection.release();

    app.listen(PORT, () => {
      console.log(`Server Running On Port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database Connection Failed:", err.message);
  });