import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Hook fetch data sederhana dengan loading, error, refresh, dan retry.
 * `fetcher` boleh berupa arrow function yang berubah setiap render;
 * nilai terbarunya disimpan di ref agar tidak memicu request berulang.
 */
export default function useApiData(fetcher, deps = []) {
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const requestId = useRef(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const load = useCallback(async (mode = 'initial') => {
    const currentRequest = ++requestId.current;

    if (mode === 'refresh') setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const result = await fetcherRef.current();
      if (mounted.current && currentRequest === requestId.current) {
        setData(result);
      }
    } catch (err) {
      if (mounted.current && currentRequest === requestId.current) {
        setError(err);
      }
    } finally {
      if (mounted.current && currentRequest === requestId.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    load('initial');
    return () => {
      requestId.current += 1;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const retry = useCallback(() => load('initial'), [load]);
  const refresh = useCallback(() => load('refresh'), [load]);

  return { data, loading, refreshing, error, retry, refresh };
}
