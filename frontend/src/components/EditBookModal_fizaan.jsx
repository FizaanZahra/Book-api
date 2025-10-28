import React, { useState } from 'react'

export default function EditBookModal({ book, onClose, onSave }) {
  const [form, setForm] = useState({
    title: book.title || '',
    author: book.author || '',
    genre: book.genre || '',
    price: book.price || 0,
    stock: book.stock || 0,
    publishedYear: book.publishedYear || ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setError('')
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    if (!form.title.trim()) return 'Title is required'
    if (!form.author.trim()) return 'Author is required'
    if (!form.genre.trim()) return 'Genre is required'
    const price = Number(form.price)
    if (isNaN(price)) return 'Price must be a number'
    if (price < 0) return 'Price must be >= 0'
    const stock = form.stock === '' ? 0 : Number(form.stock)
    if (isNaN(stock) || stock < 0) return 'Stock must be a non-negative number'
    return ''
  }

  const submit = (e) => {
    e.preventDefault()
    const v = validate()
    if (v) return setError(v)

    const payload = {
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre.trim(),
      price: Number(form.price),
      stock: form.stock === '' ? 0 : Number(form.stock),
      publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined
    }
    onSave(book._id, payload)
    onClose()
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Edit Book</h3>
  {error && <div className="alert error">{error}</div>}
        <form onSubmit={submit}>
          <input name="title" value={form.title} onChange={handleChange} required />
          <input name="author" value={form.author} onChange={handleChange} required />
          <input name="genre" value={form.genre} onChange={handleChange} required />
          <input name="price" value={form.price} onChange={handleChange} type="number" step="0.01" required />
          <input name="stock" value={form.stock} onChange={handleChange} type="number" />
          <input name="publishedYear" value={form.publishedYear} onChange={handleChange} type="number" />
          <div className="modal-actions">
            <button className="btn" type="submit">Save</button>
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
