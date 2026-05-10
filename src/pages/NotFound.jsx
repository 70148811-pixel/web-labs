import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="state">
      <h2>404 — Page Not Found</h2>
      <p>The page you're looking for does not exist.</p>
      <div style={{ marginTop: 16 }}>
        <Link to="/" className="btn btn-primary">
          ← Back to Home
        </Link>
      </div>
    </div>
  )
}
