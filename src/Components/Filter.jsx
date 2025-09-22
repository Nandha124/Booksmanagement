export default function Filters({ genre, setGenre, status, setStatus }) {
  return (
    <div className="flex gap-4 mb-4">
      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All Genres</option>
        <option>Fiction</option>
        <option>Romance</option>
        <option>Dystopian</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All Status</option>
        <option>Available</option>
        <option>Issued</option>
      </select>
    </div>
  );
}
