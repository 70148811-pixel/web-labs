import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getAllItems, deleteItem } from '../services/itemsService.js'
import Loader from '../components/Loader.jsx'

export default function ViewAllItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchItems = async () => {
    try {
      setLoading(true)
      const data = await getAllItems()
      setItems(data)
      setError('')
    } catch (err) {
      console.error(err)
      setError(
        'Failed to load items. Please verify your Firebase configuration in .env file.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return
    try {
      await deleteItem(id)
      setItems((prev) => prev.filter((i) => i.id !== id))
      toast.success('Item deleted successfully!')
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete item.')
    }
  }

  if (loading) return <Loader message="Loading items from Firestore..." />

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
          flexWrap: 'wrap',
          gap: 10
        }}
      >
        <div>
          <h2 className="page-title">All Items</h2>
          <p className="page-sub">
            {items.length} {items.length === 1 ? 'item' : 'items'} in Firestore
          </p>
        </div>
        <Link to="/create" className="btn btn-primary">
          + New Item
        </Link>
      </div>

      {error && <div className="error-box">{error}</div>}

      {items.length === 0 && !error ? (
        <div className="state">
          <h2>No items yet</h2>
          <p>Click "New Item" to add your first Firestore document.</p>
        </div>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <div key={item.id} className="item-card">
              <h3>{item.title}</h3>
              <p className="meta">📂 {item.category || 'General'}</p>
              <p>
                {item.description?.length > 120
                  ? item.description.slice(0, 120) + '...'
                  : item.description}
              </p>
              <div className="actions">
                <Link to={`/items/${item.id}`} className="btn btn-primary">
                  View
                </Link>
                <Link
                  to={`/items/${item.id}/edit`}
                  className="btn btn-secondary"
                >
                  Edit
                </Link>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
