import { useState, useEffect } from 'react'
import axios from 'axios'
import { BookOpen, Plus, Search, Edit, Trash2 } from 'lucide-react'
import BookModal from '../Components/BookModal'
import DeleteModal from '../Components/DeleteModal'
import Toast from '../Components/Toast'
import BookSkeleton from '../Components/Loading'
import Pagination from '../Components/Pagination'

const Home = () => {
  const [books, setBooks] = useState([])
  const [filteredBooks, setFilteredBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [genreFilter, setGenreFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [deletingBook, setDeletingBook] = useState(null)
  const [toast, setToast] = useState(null)

  const booksPerPage = 10
  const dummyGenres = ['Fiction', 'Science', 'Biography', 'Fantasy', 'History']
  const currentYear = new Date().getFullYear()

  const CORS_PROXY = "https://cors-anywhere.herokuapp.com/"
  const API_BASE = "https://crudcrud.com/api/d1a37c4aef864f57b2289bcd3d2094d8"

  const fetchBooks = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockBooks = [
        { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Fiction', publishedYear: '1925', status: 'Available' },
        { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Fiction', publishedYear: '1960', status: 'Issued' },
        { id: 3, title: '1984', author: 'George Orwell', genre: 'Science Fiction', publishedYear: '1949', status: 'Available' },
        { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Fiction', publishedYear: '1813', status: 'Available' },
        { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', publishedYear: '1937', status: 'Issued' },
        { id: 6, title: 'The Catcher in the Rye', author: 'J.D. Salinger', genre: 'Fiction', publishedYear: '1951', status: 'Available' },
      ];
      
      setBooks(mockBooks);
    } catch (err) {
      console.error('Fetch books error', err)
      setToast({ message: 'Failed to fetch books', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  // 🔹 Filters
  useEffect(() => {
    const q = searchTerm.trim().toLowerCase()
    const filtered = books.filter((book) => {
      const title = (book.title || '').toLowerCase()
      const author = (book.author || '').toLowerCase()
      const matchesSearch = !q || title.includes(q) || author.includes(q)
      const matchesGenre = !genreFilter || book.genre === genreFilter
      const matchesStatus = !statusFilter || book.status === statusFilter
      return matchesSearch && matchesGenre && matchesStatus
    })
    setFilteredBooks(filtered)
    setCurrentPage(1)
  }, [books, searchTerm, genreFilter, statusFilter])

  const showToast = (message, type = 'info') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }


  const handleAddBook = async (bookData) => {
    setActionLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newBook = { 
        ...bookData, 
        id: Math.max(...books.map(b => b.id), 0) + 1
      }
      
      setBooks((prev) => [...prev, newBook])
      setIsModalOpen(false)
      showToast('Book added successfully!', 'success')
    } catch (err) {
      console.error('Add book error', err)
      showToast('Failed to add book.', 'error')
    } finally {
      setActionLoading(false)
    }
  }
  const handleEditBook = async (bookData) => {
    if (!editingBook || !editingBook.id) {
      showToast('No book selected for editing', 'error')
      return
    }

    setActionLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setBooks((prev) =>
        prev.map((b) =>
          b.id === editingBook.id ? { ...bookData, id: editingBook.id } : b
        )
      )
      setIsModalOpen(false)
      setEditingBook(null)
      showToast('Book updated successfully!', 'success')
    } catch (err) {
      console.error('Edit book error', err)
      showToast('Failed to update book.', 'error')
    } finally {
      setActionLoading(false)
    }
  }
  const handleDeleteBook = async () => {
    if (!deletingBook || !deletingBook.id) {
      showToast('No book selected for deletion', 'error')
      return
    }

    setActionLoading(true)
    try {

      await new Promise(resolve => setTimeout(resolve, 500));
      
      setBooks((prev) => prev.filter((b) => b.id !== deletingBook.id))
      setIsDeleteModalOpen(false)
      setDeletingBook(null)
      showToast('Book deleted successfully!', 'success')
    } catch (err) {
      console.error('Delete book error', err)
      showToast('Failed to delete book.', 'error')
    } finally {
      setActionLoading(false)
    }
  }

  const genres = [...new Set(books.map((book) => book.genre).filter(Boolean))]
  const statuses = ['Available', 'Issued']
  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / booksPerPage))
  const startIndex = (currentPage - 1) * booksPerPage
  const paginatedBooks = filteredBooks.slice(
    startIndex,
    startIndex + booksPerPage
  )

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="text-blue-600" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Book Management Dashboard
                </h1>
                <p className="text-gray-600">Manage your library collection</p>
              </div>
            </div>
            <button
              onClick={() => {
                setEditingBook(null)
                setIsModalOpen(true)
              }}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center gap-2"
            >
              <Plus size={20} />
              Add Book
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Genres</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm">
          {loading ? (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <BookSkeleton key={i} />
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Author
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Genre
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Year
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paginatedBooks.map((book) => (
                      <tr key={book.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">
                            {book.title}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {book.author}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {book.genre}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {book.publishedYear}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              book.status === 'Available'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {book.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => {
                              setEditingBook(book)
                              setIsModalOpen(true)
                            }}
                            className="text-blue-600 hover:text-blue-900 mr-3"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => {
                              setDeletingBook(book)
                              setIsDeleteModalOpen(true)
                            }}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="md:hidden p-4">
                <div className="grid gap-4">
                  {paginatedBooks.map((book) => (
                    <div
                      key={book.id}
                      className="bg-white border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {book.title}
                          </h3>
                          <p className="text-sm text-gray-600">by {book.author}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingBook(book)
                              setIsModalOpen(true)
                            }}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => {
                              setDeletingBook(book)
                              setIsDeleteModalOpen(true)
                            }}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                          {book.genre}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            book.status === 'Available'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {book.status}
                        </span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-semibold rounded-full">
                          {book.publishedYear}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t border-gray-200">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              )}
              {filteredBooks.length === 0 && !loading && (
                <div className="text-center py-12">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No books found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your search or filter criteria.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <BookModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingBook(null)
        }}
        book={editingBook}
        onSubmit={editingBook ? handleEditBook : handleAddBook}
        loading={actionLoading}
      />

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false)
          setDeletingBook(null)
        }}
        onConfirm={handleDeleteBook}
        book={deletingBook}
        loading={actionLoading}
      />
    </div>
  )
}

export default Home