// import React from 'react'
// import { Edit, Trash2 } from 'lucide-react'

// export default function BookTable({ items = [], loading, onEdit, onDelete }) {
//   if (loading) return <div className="p-6 text-center">Loading...</div>
//   if (!items || items.length === 0) return <div className="p-6 text-center">No books found</div>

//   return (
//     <div className="overflow-x-auto bg-white rounded shadow">
//       <table className="w-full table-auto">
//         <thead className="bg-slate-50 text-sm text-slate-600">
//           <tr>
//             <th className="p-3 text-left">Title</th>
//             <th className="p-3 text-left">Author</th>
//             <th className="p-3 text-left">Genre</th>
//             <th className="p-3 text-left">Year</th>
//             <th className="p-3 text-left">Status</th>
//             <th className="p-3">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map(b => (
//             <tr key={b._id ?? b.id} className="border-t last:border-b hover:bg-gray-50">
//               <td className="p-3">{b.title}</td>
//               <td className="p-3">{b.author}</td>
//               <td className="p-3">{b.genre}</td>
//               <td className="p-3">{b.year}</td>
//               <td className="p-3">{b.status}</td>
//               <td className="p-3 text-center">
//                 <button onClick={() => onEdit(b)} className="mr-2 p-1 rounded hover:bg-slate-100" title="Edit">
//                   <Edit size={16} />
//                 </button>
//                 <button onClick={() => onDelete(b)} className="text-red-600 p-1 rounded hover:bg-slate-100" title="Delete">
//                   <Trash2 size={16} />
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }
