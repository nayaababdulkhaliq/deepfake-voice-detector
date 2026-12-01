import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UploadBox from '../components/UploadBox'
import { validateAudio } from '../utils/validateAudio'
import { analyzeAudio } from '../services/analyzeAudio'
import { useAuth } from '../context/useAuth'
import { addHistory } from '../utils/history'

function formatSize(bytes) {
  return bytes < 1024 * 1024
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export default function Analyze() {
    const { user } = useAuth()
  const [selected, setSelected] = useState(null) // { file, url }
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const urlRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
  }, [])

  function handleFile(file) {
    const message = validateAudio(file)
    if (message) {
      setError(message)
      return
    }
    setError('')
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    const url = URL.createObjectURL(file)
    urlRef.current = url
    setSelected({ file, url })
  }

  function clearFile() {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = null
    setSelected(null)
  }

  async function handleAnalyze() {
    setError('')
    setLoading(true)
    try {
      const result = await analyzeAudio(selected.file)
            addHistory(user.uid, {
        ...result,
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
      })
      navigate('/result', { state: { result } })
    } catch {
      setError('Analysis failed. Please try again.')
      setLoading(false)
    }
  }

  return (
    <>
      <div>
        <h1>Analyze Audio</h1>
        <p className="sub">Upload a voice recording to check whether it is real or synthetic.</p>
      </div>

      <section className="card">
        <h2>Upload audio</h2>
        <UploadBox onFile={handleFile} />
        {error && <p className="err" role="alert">{error}</p>}

        {selected && (
          <div className="file">
            <div>
              <strong>{selected.file.name}</strong>
              <span className="sub"> · {formatSize(selected.file.size)}</span>
            </div>
            <audio controls src={selected.url} style={{ width: '100%' }} />
            <div>
              <button type="button" className="btn btn2" onClick={clearFile} disabled={loading}>
                Remove file
              </button>
            </div>
          </div>
        )}

        <div>
          <button
            type="button"
            className="btn"
            disabled={!selected || loading}
            onClick={handleAnalyze}
          >
            {loading ? 'Analyzing…' : 'Analyze audio'}
          </button>
        </div>
      </section>
    </>
  )
}