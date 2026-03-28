import "dotenv/config";

import express from "express";
import bodyParser from "body-parser";
import RouterPayment from "./router/routerPayment.js";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use("/api", RouterPayment);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
