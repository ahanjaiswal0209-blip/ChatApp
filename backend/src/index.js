import express from "express";
import "dotenv/config";

const app = express();

console.log(process.env.MONGO_URI);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is up and running on port: ${PORT}`);
});
