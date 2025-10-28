import React, { useEffect, useState } from 'react'
import api from './api'
import AddBookForm from './components/AddBookForm_fizaan'
import BookList from './components/BookList_fizaan'
import EditBookModal from './components/EditBookModal_fizaan'
import DeleteConfirm from './components/DeleteConfirm_fizaan'
import Toast from './components/Toast_fizaan'

export default function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [toast, setToast] = useState(null)
  const [query, setQuery] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterGenre, setFilterGenre] = useState('')
  const [filterAuthor, setFilterAuthor] = useState('')
  const [dark, setDark] = useState(false)

  const fetchBooks = async () => {
    try {
      setLoading(true)
      const params = {}
      if (query) params.q = query
      if (filterGenre) params.genre = filterGenre
      if (filterAuthor) params.author = filterAuthor
      const res = await api.get('/api/books', { params })
      setBooks(res.data)
    } catch (err) {
      showToast('Failed to fetch books', 'error')
    } finally {
      setLoading(false)
    }
  }

  // Debounce searchTerm -> query
  useEffect(() => {
    const t = setTimeout(() => setQuery(searchTerm), 350)
    return () => clearTimeout(t)
  }, [searchTerm])

  useEffect(() => {
    fetchBooks()
  }, [query, filterGenre, filterAuthor])

  const addBook = async (data) => {
    try {
      const res = await api.post('/api/books', data)
      setBooks(prev => [res.data, ...prev])
      showToast('Book added', 'success')
    } catch (err) {
      showToast(err?.response?.data?.error || 'Failed to add book', 'error')
    }
  }

  const updateBook = async (id, data) => {
    try {
      const res = await api.put(`/api/books/${id}`, data)
      setBooks(prev => prev.map(b => b._id === id ? res.data : b))
      showToast('Book updated', 'success')
    } catch (err) {
      showToast(err?.response?.data?.error || 'Failed to update book', 'error')
    }
  }

  const deleteBook = async (id) => {
    try {
      await api.delete(`/api/books/${id}`)
      setBooks(prev => prev.filter(b => b._id !== id))
      showToast('Book deleted', 'success')
    } catch (err) {
      showToast('Failed to delete book', 'error')
    } finally {
      setDeleting(null)
    }
  }

  const showToast = (message, type = 'info') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const total = books.length
  const outOfStock = books.filter(b => b.stock <= 0).length

  // derive filter options from current books
  const genres = Array.from(new Set(books.map(b => b.genre).filter(Boolean)))
  const authors = Array.from(new Set(books.map(b => b.author).filter(Boolean)))

  // persist dark mode
  useEffect(() => {
    try {
      const saved = localStorage.getItem('dark_mode')
      if (saved) setDark(saved === '1')
    } catch (e) {}
  }, [])
  useEffect(() => {
    try { localStorage.setItem('dark_mode', dark ? '1' : '0') } catch (e) {}
  }, [dark])

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header>
        <h1>Book Inventory</h1>
        <div className="header-controls">
          <div className="counts">Total: {total} | Out of stock: {outOfStock}</div>
          <div>
            <button onClick={() => setDark(d => !d)} className="btn">{dark ? 'Light' : 'Dark'}</button>
          </div>
        </div>
      </header>

      <main>
        <section className="left">
          <AddBookForm onAdd={addBook} />
          <div className="filters">
            <input placeholder="Search by title/author/genre" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            <select value={filterAuthor} onChange={e => setFilterAuthor(e.target.value)}>
              <option value="">All authors</option>
              {authors.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <select value={filterGenre} onChange={e => setFilterGenre(e.target.value)}>
              <option value="">All genres</option>
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
            <button onClick={() => { setSearchTerm(''); setQuery(''); setFilterGenre(''); setFilterAuthor(''); }} className="btn small">Clear</button>
          </div>
        </section>
        <section className="right">
          <BookList
            loading={loading}
            books={books}
            onEdit={b => setEditing(b)}
            onDelete={b => setDeleting(b)}
          />
        </section>
      </main>

      {editing && (
        <EditBookModal book={editing} onClose={() => setEditing(null)} onSave={updateBook} />
      )}

      {deleting && (
        <DeleteConfirm book={deleting} onClose={() => setDeleting(null)} onConfirm={() => deleteBook(deleting._id)} />
      )}

      {toast && <Toast {...toast} />}
    </div>
  )
}
