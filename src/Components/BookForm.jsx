// import { useForm } from "react-hook-form";
// import { createBook, updateBook } from "../api/Book";
// import toast from "react-hot-toast";

// export default function BookForm({ initial, onClose, refetch }) {
//   const { register, handleSubmit } = useForm({ defaultValues: initial || {} });

//   const onSubmit = async (data) => {
//     if (initial) {
//       await updateBook(initial.id, data);
//       toast.success("Book updated");
//     } else {
//       await createBook(data);
//       toast.success("Book added");
//     }
//     refetch();
//     onClose();
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 bg-white p-6 rounded shadow">
//       <input {...register("title")} placeholder="Title" className="border p-2 w-full" required />
//       <input {...register("author")} placeholder="Author" className="border p-2 w-full" required />
//       <input {...register("genre")} placeholder="Genre" className="border p-2 w-full" />
//       <input {...register("year")} placeholder="Year" type="number" className="border p-2 w-full" />
//       <select {...register("status")} className="border p-2 w-full">
//         <option>Available</option>
//         <option>Issued</option>
//       </select>
//       <div className="flex justify-end gap-2">
//         <button type="button" onClick={onClose} className="px-4 py-2 border">Cancel</button>
//         <button className="px-4 py-2 bg-blue-600 text-white">Save</button>
//       </div>
//     </form>
//   );
// }

import { useState } from "react";
import axios from "axios";

const API = "https://crudcrud.com/api/d1a37c4aef864f57b2289bcd3d2094d8/books";

export default function BookForm() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API, { title, author });
    window.location.href = "/";
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded"
        required
      />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        className="w-full border p-2 rounded"
        required
      />
      <button className="bg-green-500 text-white px-4 py-2 rounded">
        Save
      </button>
    </form>
  );
}