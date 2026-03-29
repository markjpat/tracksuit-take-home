import { expect } from "jsr:@std/expect";
import { beforeAll, describe, it } from "jsr:@std/testing/bdd";
import { withDB } from "../testing.ts";
import deleteInsight from "./delete-insight.ts";

describe("deleting an insight", () => {
  describe("insight does not exist", () => {
    withDB((fixture) => {
      let result: boolean;

      beforeAll(() => {
        result = deleteInsight({ ...fixture, id: 999 });
      });

      it("returns false", () => {
        expect(result).toBe(false);
      });
    });
  });

  describe("insight exists", () => {
    withDB((fixture) => {
      let result: boolean;

      beforeAll(() => {
        fixture.insights.insert([
          { brand: 0, createdAt: new Date().toISOString(), text: "1" },
          { brand: 1, createdAt: new Date().toISOString(), text: "2" },
          { brand: 2, createdAt: new Date().toISOString(), text: "3" },
        ]);
        result = deleteInsight({ ...fixture, id: 2 });
      });

      it("returns true", () => {
        expect(result).toBe(true);
      });

      it("removes the insight from the database", () => {
        const rows = fixture.insights.selectAll();
        expect(rows).toHaveLength(2);
        expect(rows.find((r) => r.id === 2)).toBeUndefined();
      });

      it("does not remove other insights", () => {
        const rows = fixture.insights.selectAll();
        expect(rows.find((r) => r.id === 1)).toBeDefined();
        expect(rows.find((r) => r.id === 3)).toBeDefined();
      });
    });
  });
});
