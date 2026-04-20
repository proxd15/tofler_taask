import { useState, useEffect, useRef } from "react";

const API = import.meta.env.VITE_API_URL;

export function useSearch() {
  const [query, setQuery]     = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const cache                 = useRef({});  // prefix → results[]

  useEffect(() => {
    if (query.length < 2) { setResults([]); return; }

    const prefix = query.slice(0, 3).toLowerCase();

    // already cached → filter client-side, zero API calls
    if (cache.current[prefix]) {
      const filtered = cache.current[prefix].filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res  = await fetch(`${API}/search?query=${prefix}`,
                             { signal: controller.signal });
        const data = await res.json();
        cache.current[prefix] = data;   // store in cache
        setResults(data);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => { clearTimeout(timer); controller.abort(); };
  }, [query]);

  return { query, setQuery, results, loading };
}