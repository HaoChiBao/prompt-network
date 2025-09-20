
import dotenv from "dotenv";
import express from "express";
import cors from "cors";

// get routes
import { example } from "./routers/route-example";

// dotenv.config();
dotenv.config({ path: '.env.local' });

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 8080;

const app = express();

app.use(express.json({ limit: '100mb' }))
app.use(cors({
  origin: true,
  // origin: [''],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
console.log(process.env.TEST);

// use routes
app.use("/example", example);

app.get("/", (req, res) => {
  res.status(200).json({ status: "what's up", env_test: process.env.TEST });

});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
 