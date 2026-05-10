import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { createItem } from '../services/itemsService.js'

export default function CreateItem() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: ''
  })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) {
      toast.warn('Title and description are required.')
      return
    }
    try {
      setSubmitting(true)
      await createItem({
        title: form.title.trim(),
        category: form.category.trim() || 'General',
        description: form.description.trim()
      })
      toast.success('Item created successfully!')
      navigate('/items')
    } catch (err) {
      console.error(err)
      toast.error('Failed to create item. Check your Firebase config.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="card">
      <h2 className="page-title">Create New Item</h2>
      <p className="page-sub">
        Fill in the details below to add a new document to Firestore.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            className="form-control"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter item title"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            id="category"
            name="category"
            type="text"
            className="form-control"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Web Engineering"
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            className="form-control"
            value={form.description}
            onChange={handleChange}
            placeholder="Write a short description..."
            required
          />
        </div>
        <div className="btn-group">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Saving...' : 'Save Item'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/items')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
