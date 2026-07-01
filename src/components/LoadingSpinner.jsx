export default function LoadingSpinner() {
  return (
    <div className="spinner-wrap">
      <div className="spinner" aria-label="Loading" />
      <p className="spinner__text">Fetching weather…</p>
    </div>
  )
}
