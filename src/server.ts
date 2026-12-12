import express, { Request, Response } from "express";
import path from "node:path";

const app = express();
const PORT = process.env.PORT || 3000;

// optional + or - sign, then digits (decimals allowed). Nothing else.
const NUMBER_PATTERN = /^[+-]?(\d+\.?\d*|\.\d+)$/;

// serve the frontend files from the "public" folder
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/add", (req: Request, res: Response) => {
  const { a, b } = req.query;

  if (
    typeof a !== "string" ||
    typeof b !== "string" ||
    !NUMBER_PATTERN.test(a) ||
    !NUMBER_PATTERN.test(b)
  ) {
    res.status(400).json({ error: "Both inputs must be numbers, optionally starting with + or -" });
    return;
  }

  res.json({ result: Number(a) + Number(b) });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});