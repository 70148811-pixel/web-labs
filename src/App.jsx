import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import CreateItem from './pages/CreateItem.jsx'
import ViewAllItems from './pages/ViewAllItems.jsx'
import ViewSingleItem from './pages/ViewSingleItem.jsx'
import EditItem from './pages/EditItem.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateItem />} />
          <Route path="/items" element={<ViewAllItems />} />
          <Route path="/items/:id" element={<ViewSingleItem />} />
          <Route path="/items/:id/edit" element={<EditItem />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>© 2026 Web Engineering Assignment 03 - React + Firebase CRUD</p>
      </footer>
      <ToastContainer position="top-right" autoClose={2500} theme="colored" />
    </div>
  )
}
