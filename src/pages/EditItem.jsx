import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getItem, updateItem } from '../services/itemsService.js'
import Loader from '../components/Loader.jsx'

export default function EditItem() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', category: '', description: '' })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const data = await getItem(id)
        if (!data) {
          setError('Item not found.')
        } else {
          setForm({
            title: data.title || '',
            category: data.category || '',
            description: data.description || ''
          })
        }
      } catch (err) {
        console.error(err)
        setError('Failed to load item for editing.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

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
      await updateItem(id, {
        title: form.title.trim(),
        category: form.category.trim() || 'General',
        description: form.description.trim()
      })
      toast.success('Item updated successfully!')
      navigate(`/items/${id}`)
    } catch (err) {
      console.error(err)
      toast.error('Failed to update item.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loader message="Loading item data..." />

  if (error) {
    return (
      <div className="card">
        <div className="error-box">{error}</div>
        <Link to="/items" className="btn btn-primary">
          ← Back to All Items
        </Link>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="page-title">Edit Item</h2>
      <p className="page-sub">
        Update the details below and save to Firestore.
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
            required
          />
        </div>
        <div className="btn-group">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Updating...' : 'Update Item'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(`/items/${id}`)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
