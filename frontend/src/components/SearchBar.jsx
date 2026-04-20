import { useSearch } from "../hooks/useSearch";

export default function SearchBar() {
  const { query, setQuery, results, loading } = useSearch();

  return (
    <div style={{ position: "relative", maxWidth: 480 }}>

      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search companies..."
        style={{ width: "100%", padding: "10px 14px" }}
      />

      {/* loading indicator */}
      {loading && <p>Searching...</p>}

      {/* no results */}
      {!loading && query.length >= 2 && results.length === 0 && (
        <p>No companies found.</p>
      )}

      {/* results list */}
      {results.length > 0 && (
        <ul>
          {results.map(company => (
            <li key={company.id}>
              {company.name}
            </li>
          ))}
        </ul>
      )}

    </div>
  );
}