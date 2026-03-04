require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRouter = require("./routes/product-routes");
const bookRouter = require("./routes/book-routes");

const app = express();

//connect to database
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("mongodb connected succesfully");
  })
  .catch((e) => {
    console.log(e);
  });

//use middleware
app.use(express.json());

//routes
app.use("/products", productRouter);
app.use("/reference", bookRouter);

app.listen(process.env.PORT, () => {
  console.log(`server now running on port ${process.env.PORT}`);
});
