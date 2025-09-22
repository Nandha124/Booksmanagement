import BookForm from "../Components/BookForm";

export default function AddBook() {
  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Add Book</h2>
      <BookForm />
    </div>
  );
}
