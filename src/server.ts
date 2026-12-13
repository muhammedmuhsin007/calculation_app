import express, { Request, Response } from "express";
import path from "node:path";
import { add, multiply, isValidNumber } from "./add";

const app = express();
const PORT = process.env.PORT || 3000;
const ENVIRONMENT = process.env.ENVIRONMENT_NAME || "local";

app.use(express.static(path.join(process.cwd(), "public")));

const INVALID_INPUT_MESSAGE =
  "Both inputs must be numbers, optionally starting with + or -";

app.get("/add", (req: Request, res: Response) => {
  const { a, b } = req.query;

  if (!isValidNumber(a) || !isValidNumber(b)) {
    res.status(400).json({ error: INVALID_INPUT_MESSAGE });
    return;
  }

  res.json({ result: add(a, b) });
});

app.get("/multiply", (req: Request, res: Response) => {
  const { a, b } = req.query;

  if (!isValidNumber(a) || !isValidNumber(b)) {
    res.status(400).json({ error: INVALID_INPUT_MESSAGE });
    return;
  }

  res.json({ result: multiply(a, b) });
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", environment: ENVIRONMENT });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${ENVIRONMENT} environment`);
});