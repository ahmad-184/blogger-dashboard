"use client";

import { useEffect, useState } from "react";
import { RecordSubscription } from "pocketbase";
import { pb } from "@/lib/pocketbase";

type UseRealtimeCollectionOptions = {
  expand?: string;
  filter?: string;
  sort?: string;
  perPage?: number;
};

export function useRealtimeCollection<T extends Record<string, any>>(
  collectionName: string,
  options: UseRealtimeCollectionOptions = {}
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let active = true; // guard against state updates after unmount

    async function fetchData() {
      try {
        setLoading(true);

        const resultList = await pb
          .collection(collectionName)
          .getList<T>(1, options.perPage ?? 50, {
            filter: options.filter,
            sort: options.sort,
            expand: options.expand,
            requestKey: null, // disable auto-cancel
          });

        if (!active) return;
        setData(resultList.items);

        unsub = await pb
          .collection(collectionName)
          .subscribe<T>("*", (e: RecordSubscription<T>) => {
            setData((prev) => {
              if (e.action === "create") return [e.record, ...prev];
              if (e.action === "update")
                return prev.map((item) =>
                  item.id === e.record.id ? e.record : item
                );
              if (e.action === "delete")
                return prev.filter((item) => item.id !== e.record.id);
              return prev;
            });
          });
      } catch (err: any) {
        if (active) setError(err);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchData();

    return () => {
      active = false;
      if (unsub) unsub();
      setError(null);
      setLoading(false);
    };
  }, [
    collectionName,
    options.expand,
    options.filter,
    options.sort,
    options.perPage,
  ]);

  return { data, loading, error };
}
