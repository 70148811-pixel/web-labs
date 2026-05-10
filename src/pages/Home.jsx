import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="hero">
      <h1>Welcome to React Firebase CRUD</h1>
      <p>
        A Single Page Application built with React Router DOM and Firebase
        Firestore. Create, view, edit, and delete items in real time.
      </p>
      <div className="btn-group" style={{ justifyContent: 'center' }}>
        <Link to="/items" className="btn btn-primary">
          View All Items
        </Link>
        <Link to="/create" className="btn btn-success">
          + Create New Item
        </Link>
      </div>

      <div className="feature-grid">
        <div className="feature">
          <h3>🚀 SPA Routing</h3>
          <p>Navigate between pages without reloads using React Router DOM.</p>
        </div>
        <div className="feature">
          <h3>☁️ Firebase Firestore</h3>
          <p>Cloud-backed data storage with real-time CRUD operations.</p>
        </div>
        <div className="feature">
          <h3>🔗 Dynamic Routing</h3>
          <p>Each item gets its own unique URL via dynamic parameters.</p>
        </div>
        <div className="feature">
          <h3>✏️ Full CRUD</h3>
          <p>Create, Read, Update, and Delete with instant UI updates.</p>
        </div>
      </div>
    </section>
  )
}
