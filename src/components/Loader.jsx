export default function Loader({ message = 'Loading...' }) {
  return (
    <div className="state">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  )
}
