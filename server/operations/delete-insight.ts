import type { HasDBClient } from "../shared.ts";

type Input = HasDBClient & {
  id: number;
};

export default (input: Input): boolean => {
  console.log(`Deleting insight id=${input.id}`);

  input.db.exec("DELETE FROM insights WHERE id = ?", input.id);

  const changes = input.db.changes;
  console.log(`Deleted ${changes} row(s)`);
  return changes > 0;
};
