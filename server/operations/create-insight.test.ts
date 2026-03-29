import { expect } from "jsr:@std/expect";
import { beforeAll, describe, it } from "jsr:@std/testing/bdd";
import type { Insight } from "$models/insight.ts";
import { withDB } from "../testing.ts";
import createInsight from "./create-insight.ts";

describe("creating an insight", () => {
  describe("inserting into empty DB", () => {
    withDB((fixture) => {
      let result: Insight;

      beforeAll(() => {
        result = createInsight({ ...fixture, brand: 1, text: "Test insight" });
      });

      it("returns the created insight", () => {
        expect(result.brand).toBe(1);
        expect(result.text).toBe("Test insight");
        expect(result.id).toBeGreaterThan(0);
        expect(result.createdAt).toBeInstanceOf(Date);
      });

      it("persists insight in the database", () => {
        const rows = fixture.insights.selectAll();
        expect(rows).toHaveLength(1);
        expect(rows[0].brand).toBe(1);
        expect(rows[0].text).toBe("Test insight");
      });
    });
  });

  describe("inserting into populated DB", () => {
    withDB((fixture) => {
      let result: Insight;

      beforeAll(() => {
        fixture.insights.insert([
          { brand: 0, createdAt: new Date().toISOString(), text: "existing" },
        ]);
        result = createInsight({ ...fixture, brand: 2, text: "New insight" });
      });

      it("returns the new insight with correct id", () => {
        expect(result.id).toBe(2);
        expect(result.brand).toBe(2);
        expect(result.text).toBe("New insight");
      });

      it("does not remove existing insights", () => {
        const rows = fixture.insights.selectAll();
        expect(rows).toHaveLength(2);
      });
    });
  });
});
