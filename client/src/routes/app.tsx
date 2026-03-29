import { useCallback, useEffect, useState } from "react";
import { Header } from "../components/header/header.tsx";
import { Insights } from "../components/insights/insights.tsx";
import styles from "./app.module.css";
import type { Insight } from "../schemas/insight.ts";

export const App = () => {
  const [insights, setInsights] = useState<Insight[]>([]);

  const fetchInsights = useCallback(() => {
    fetch("/api/insights")
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch insights: ${res.status}`);
        return res.json();
      })
      .then((data) =>
        setInsights(
          data.map((item: Record<string, unknown>) => ({
            id: item.id as number,
            brandId: item.brand as number,
            date: new Date(item.createdAt as string),
            text: item.text as string,
          })),
        )
      )
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    fetchInsights();
  }, [fetchInsights]);

  return (
    <main className={styles.main}>
      <Header onInsightCreated={fetchInsights} />
      <Insights
        className={styles.insights}
        insights={insights}
        onInsightDeleted={fetchInsights}
      />
    </main>
  );
};
