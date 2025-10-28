import React from 'react'

export default function DeleteConfirm({ book, onClose, onConfirm }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Delete Book</h3>
        <p>Are you sure you want to delete <strong>{book.title}</strong>?</p>
        <div className="modal-actions">
          <button className="btn danger" onClick={onConfirm}>Yes, delete</button>
          <button className="btn" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
