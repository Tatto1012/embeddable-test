import './DuplicateMessage.styles.css'

function DuplicateMessage({ message }) {
  if (!message) return null
  return (
    <p className="duplicate-message duplicate-message--error" role="alert">
      {message}
    </p>
  )
}

export default DuplicateMessage
