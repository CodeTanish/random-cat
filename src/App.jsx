import { useCallback, useState } from 'react'
// import './App.css'

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    background: '#f4f4f4',
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    width: '100%',
    maxWidth: '700px',
    background: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
  },
  title: {
    marginBottom: '20px',
    fontSize: '32px',
    color: '#222',
  },
  button: {
    padding: '12px 20px',
    fontSize: '16px',
    border: 'none',
    borderRadius: '10px',
    backgroundColor: '#222',
    color: '#fff',
    cursor: 'pointer',
    marginBottom: '20px',
  },
  buttonDisabled: {
    padding: '12px 20px',
    fontSize: '16px',
    border: 'none',
    borderRadius: '10px',
    backgroundColor: '#777',
    color: '#fff',
    cursor: 'not-allowed',
    marginBottom: '20px',
  },
  message: {
    fontSize: '16px',
    color: '#555',
    marginTop: '10px',
  },
  error: {
    color: 'red',
    marginBottom: '15px',
  },
  image: {
    width: '100%',
    maxHeight: '350px',
    objectFit: 'cover',
    borderRadius: '12px',
    marginBottom: '20px',
  },
  catName: {
    fontSize: '28px',
    marginBottom: '10px',
    color: '#111',
  },
  text: {
    fontSize: '16px',
    color: '#333',
    marginBottom: '10px',
    lineHeight: '1.6',
    textAlign: 'left',
  },
}

function App() {
  const [cat, setCat] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchCat = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch('https://api.freeapi.app/api/v1/public/cats/cat/random')

      if (!response.ok) {
        throw new Error('Failed to fetch cat')
      }

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.message || 'Something went wrong')
      }

      setCat(result.data)
    } catch (err) {
      setError(err.message || 'Unable to load cat')
    } finally {
      setLoading(false)
    }
  }, [])

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Random Cat Generator</h1>

        <button
          onClick={fetchCat}
          disabled={loading}
          style={loading ? styles.buttonDisabled : styles.button}
        >
          {loading ? 'Loading...' : cat ? 'Show Another Cat' : 'Show Cat'}
        </button>

        {error && <p style={styles.error}>{error}</p>}

        {!cat && !loading && !error && (
          <p style={styles.message}>Click the button to see a random cat.</p>
        )}

        {cat && (
          <div>
            <img src={cat.image} alt={cat.name} style={styles.image} />

            <h2 style={styles.catName}>{cat.name}</h2>

            <p style={styles.text}>
              <strong>Origin:</strong> {cat.origin}
            </p>

            <p style={styles.text}>
              <strong>Temperament:</strong> {cat.temperament}
            </p>

            <p style={styles.text}>
              <strong>Life Span:</strong> {cat.life_span} years
            </p>

            <p style={styles.text}>
              <strong>Weight:</strong> {cat.weight.metric} kg
            </p>

            <p style={styles.text}>
              <strong>Description:</strong> {cat.description}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App