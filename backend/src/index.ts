import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";

import pool from "./config/db";
import companyRoutes from "./routes/company.routes";
import errorHandling from "./middlewares/error.middleware";
import { initializeDatabase } from "./models/init";

const app = express();
const port = process.env.PORT || 5002;

app.use(express.json());
app.use(cors());

(async () => {
  await initializeDatabase();
})();

//Routes
app.use("/api", companyRoutes);

//Error Handling
app.use(errorHandling);

app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");
  res.send(`The database name is ${result.rows[0].current_database}`);
});

app.listen(port, () => {
  console.log(`server running on port ${port}`);
});
