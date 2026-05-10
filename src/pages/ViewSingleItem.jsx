import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getItem, deleteItem } from '../services/itemsService.js'
import Loader from '../components/Loader.jsx'

function formatDate(ts) {
  if (!ts) return 'N/A'
  if (ts?.toDate) return ts.toDate().toLocaleString()
  return new Date(ts).toLocaleString()
}

export default function ViewSingleItem() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const data = await getItem(id)
        if (!data) {
          setError('Item not found.')
        } else {
          setItem(data)
        }
      } catch (err) {
        console.error(err)
        setError('Failed to load item.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleDelete = async () => {
    if (!confirm('Delete this item permanently?')) return
    try {
      await deleteItem(id)
      toast.success('Item deleted!')
      navigate('/items')
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete item.')
    }
  }

  if (loading) return <Loader message="Loading item..." />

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
      <p className="page-sub" style={{ marginBottom: 6 }}>
        Item ID: <code>{item.id}</code>
      </p>
      <h2 className="page-title">{item.title}</h2>

      <div className="detail-meta">
        <span>📂 {item.category || 'General'}</span>
        <span>🕒 Created: {formatDate(item.createdAt)}</span>
        <span>✏️ Updated: {formatDate(item.updatedAt)}</span>
      </div>

      <div className="detail-body">{item.description}</div>

      <div className="btn-group">
        <Link to={`/items/${item.id}/edit`} className="btn btn-primary">
          Edit
        </Link>
        <button className="btn btn-danger" onClick={handleDelete}>
          Delete
        </button>
        <Link to="/items" className="btn btn-secondary">
          ← Back
        </Link>
      </div>
    </div>
  )
}
