// hooks/usePaginatedList.js
import { useState, useCallback, useEffect } from "react";

export function usePaginatedList(fetchFn, limit) {
  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const res = await fetchFn(cursor, limit);
      setItems((prev) => [...prev, ...(res?.items || [])]);
      setCursor(res?.nextCursor || null);
      setHasMore(!!res?.nextCursor);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [cursor, loading, hasMore, fetchFn, limit]);

  useEffect(() => {
    loadMore();
  }, []);

  return { items, loading, hasMore, loadMore };
}