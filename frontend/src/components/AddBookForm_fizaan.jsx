import React, { useState } from 'react'

export default function AddBookForm({ onAdd }) {
  const [form, setForm] = useState({ title: '', author: '', genre: '', price: '', stock: '', publishedYear: '' })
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
      price: Number(form.price || 0),
      stock: form.stock === '' ? 0 : Number(form.stock),
      publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined
    }

    onAdd(payload)
    setForm({ title: '', author: '', genre: '', price: '', stock: '', publishedYear: '' })
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h3>Add Book</h3>
    {error && <div className="alert error">{error}</div>}
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <input name="author" placeholder="Author" value={form.author} onChange={handleChange} required />
      <input name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} required />
      <input name="price" placeholder="Price" value={form.price} onChange={handleChange} required type="number" step="0.01" />
      <input name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} type="number" />
      <input name="publishedYear" placeholder="Published Year" value={form.publishedYear} onChange={handleChange} type="number" />
      <button className="btn" type="submit">Add</button>
    </form>
  )
}
