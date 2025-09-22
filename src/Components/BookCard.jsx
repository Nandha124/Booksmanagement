// import axios from "axios";
// import { useState } from "react";

// const API = "https://crudcrud.com/api/d1a37c4aef864f57b2289bcd3d2094d8/books";

// export default function BookCard({ book, onUpdate }) {
//   const [editing, setEditing] = useState(false);
//   const [title, setTitle] = useState(book.title);
//   const [author, setAuthor] = useState(book.author);


//   const handleDelete = async () => {
//   try {
//     await axios.delete(`${API}/${book._id}`);
//     onUpdate();
//     showToast("Book deleted successfully!", "success");
//   } catch (err) {
//     showToast("Failed to delete book.", "error");
//   }
// };
// const handleAdd = async () => {
//   try {
//     await axios.post(API, newBook);
//     onUpdate();
//     showToast("Book added successfully!", "success");
//   } catch (err) {
//     showToast("Failed to add book.", "error");
//   }
// };



//   const handleSave = async () => {
//     await axios.put(`${API}/${book._id}`, { title, author });
//     setEditing(false);
//     onUpdate();
//   };

//   return (
//     <div className="border p-4 rounded shadow">
//       {editing ? (
//         <div className="space-y-2">
//           <input
//             className="w-full border p-2 rounded"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//           />
//           <input
//             className="w-full border p-2 rounded"
//             value={author}
//             onChange={(e) => setAuthor(e.target.value)}
//           />
//           <button onClick={handleSave} className="bg-green-500 text-white px-2 py-1 rounded">Save</button>
//         </div>
//       ) : (
//         <>
//           <h3 className="font-semibold">{book.title}</h3>
//           <p className="text-gray-600">{book.author}</p>
//           <div className="flex gap-2 mt-2">
//             <button onClick={() => setEditing(true)} className="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
//             <button onClick={handleDelete} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }
