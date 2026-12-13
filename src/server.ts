import express, { Request, Response } from "express";
import path from "node:path";
import { add, isValidNumber } from "./add";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(process.cwd(), "public")));

app.get("/add", (req: Request, res: Response) => {
  const { a, b } = req.query;

  if (!isValidNumber(a) || !isValidNumber(b)) {
    res.status(400).json({ error: "Both inputs must be numbers, optionally starting with + or -" });
    return;
  }

  res.json({ result: add(a, b) });
});

const ENVIRONMENT = process.env.ENVIRONMENT_NAME || "local";

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", environment: ENVIRONMENT });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});