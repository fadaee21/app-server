import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

// POST - save a message
app.post("/messages", async (req, res) => {
  const { name, content } = req.body;
  const message = await prisma.message.create({
    data: { name, content },
  });
  res.json(message);
});

// GET - get all messages
app.get("/messages", async (req, res) => {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json(messages);
});

app.listen(3001, "0.0.0.0", () => {
  console.log("Backend running on http://0.0.0.0:3001");
});
