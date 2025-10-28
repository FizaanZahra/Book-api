import React from 'react'

export default function BookList({ books, loading, onEdit, onDelete }) {
  if (loading) return <div className="card">Loading...</div>
  if (!books.length) return <div className="card">No books found</div>

  return (
    <div className="card table-card">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id} className={b.stock <= 0 ? 'out' : ''}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.genre}</td>
              <td>{b.price}</td>
              <td>{b.stock}</td>
              <td>{b.publishedYear || '-'}</td>
              <td>
                <button className="btn small" onClick={() => onEdit(b)}>Edit</button>
                <button className="btn small danger" onClick={() => onDelete(b)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
