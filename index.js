const express = require("express");
const app = express();
require('dotenv').config()
const cors = require('cors')
const port = process.env.PORT|| 3000;

// middlewares
app.use(express.json())
app.use(cors())

//router
const bookRoutes = require("./src/routes/bookRoutes.js")
app.use("/books",bookRoutes )


app.get("/", (req, res) => {
  res.send("Welcome to books api store...");
});




app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
