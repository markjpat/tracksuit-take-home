import type { Insight } from "$models/insight.ts";
import type { HasDBClient } from "../shared.ts";

type Input = HasDBClient & {
  brand: number;
  text: string;
};

export default (input: Input): Insight => {
  console.log(`Creating insight for brand=${input.brand}`);

  const createdAt = new Date();

  input.db.exec(
    "INSERT INTO insights (brand, createdAt, text) VALUES (?, ?, ?)",
    input.brand,
    createdAt.toISOString(),
    input.text,
  );

  const id = input.db.lastInsertRowId;

  const result: Insight = {
    id,
    brand: input.brand,
    createdAt,
    text: input.text,
  };

  console.log("Insight created:", result);
  return result;
};
