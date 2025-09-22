// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
// import { useState, useMemo } from "react";
// import BookCard from "./BookCard";
// import Loader from "./Loading";

// const API = "https://crudcrud.com/api/d1a37c4aef864f57b2289bcd3d2094d8/books";

// export default function BookList() {
//   const { data, isLoading, refetch } = useQuery({
//     queryKey: ["books"],
//     queryFn: () => axios.get(API).then((res) => res.data),
//   });

//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState("title");
//   const [page, setPage] = useState(1);
//   const itemsPerPage = 10;
//   const filteredBooks = useMemo(() => {
//     let list = data || [];
//     if (search) {
//       list = list.filter(
//         (b) =>
//           b.title.toLowerCase().includes(search.toLowerCase()) ||
//           b.author.toLowerCase().includes(search.toLowerCase())
//       );
//     }
//     list.sort((a, b) => a[sortBy].localeCompare(b[sortBy]));
//     return list;
//   }, [data, search, sortBy]);

//   const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
//   const currentBooks = filteredBooks.slice(
//     (page - 1) * itemsPerPage,
//     page * itemsPerPage
//   );

//   if (isLoading) return <Loader />;

//   return (
//     <div className="space-y-4">
//       {/* Search + Filter controls */}
//       <div className="flex flex-col sm:flex-row gap-2 items-center justify-between">
//         <input
//           type="text"
//           placeholder="Search by title or author"
//           value={search}
//           onChange={(e) => {
//             setSearch(e.target.value);
//             setPage(1);
//           }}
//           className="border p-2 rounded w-full sm:w-1/2"
//         />
//         <select
//           value={sortBy}
//           onChange={(e) => setSortBy(e.target.value)}
//           className="border p-2 rounded"
//         >
//           <option value="title">Sort by Title</option>
//           <option value="author">Sort by Author</option>
//         </select>
//       </div>

//       {/* Book grid */}
//       <div className="grid md:grid-cols-2 gap-4">
//         {currentBooks.map((book) => (
//           <BookCard key={book._id} book={book} onUpdate={refetch} />
//         ))}
//       </div>

//       {/* Pagination controls */}
//       <div className="flex justify-center gap-4 mt-4">
//         <button
//           onClick={() => setPage((p) => Math.max(p - 1, 1))}
//           disabled={page === 1}
//           className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
//         >
//           Previous
//         </button>
//         <span className="self-center">
//           Page {page} of {totalPages}
//         </span>
//         <button
//           onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
//           disabled={page === totalPages}
//           className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }
