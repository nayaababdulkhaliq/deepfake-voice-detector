import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, Trash2 } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { CLASS_LABELS } from '../config'
import { getHistory, removeHistory, clearHistory } from '../utils/history'
import ConfirmDialog from '../components/ConfirmDialog'

export default function History() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [entries, setEntries] = useState(() => getHistory(user.uid))
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [confirmOpen, setConfirmOpen] = useState(false)

  const shown = entries.filter(
    (e) =>
      e.fileName.toLowerCase().includes(query.trim().toLowerCase()) &&
      (filter === 'all' || e.predictedClass === filter)
  )

  function handleDelete(id) {
    setEntries(removeHistory(user.uid, id))
  }

  function handleConfirmClear() {
    clearHistory(user.uid)
    setEntries([])
    setConfirmOpen(false)
  }

  return (
    <>
      <div>
        <h1>History</h1>
        <p className="sub">Previously analyzed recordings. Saved in this browser only (demo).</p>
      </div>

      <section className="card">
        {entries.length === 0 ? (
          <>
            <p className="sub">No analyses yet.</p>
            <div>
              <Link className="btn" to="/analyze">Analyze your first file</Link>
            </div>
          </>
        ) : (
          <>
            <div className="tools">
              <label className="fld">
                Search by file name
                <input className="in" type="search" value={query}
                  onChange={(e) => setQuery(e.target.value)} />
              </label>
              <label className="fld">
                Class
                <select className="in" value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="all">All classes</option>
                  {Object.entries(CLASS_LABELS).map(([k, label]) => (
                    <option key={k} value={k}>{label}</option>
                  ))}
                </select>
              </label>
              <button type="button" className="btn btn2" onClick={() => setConfirmOpen(true)}>
                <Trash2 size={16} aria-hidden="true" /> Clear all history
              </button>
            </div>

            {shown.length === 0 ? (
              <p className="sub">No results match your search.</p>
            ) : (
              <div className="tblwrap">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">File name</th>
                      <th scope="col">Date</th>
                      <th scope="col">Predicted class</th>
                      <th scope="col">Confidence</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((e) => (
                      <tr key={e.id}>
                        <td>{e.fileName}</td>
                        <td>{new Date(e.date).toLocaleString()}</td>
                        <td>{CLASS_LABELS[e.predictedClass]}</td>
                        <td>{(e.confidence * 100).toFixed(1)}%</td>
                        <td>
                          <div className="acts">
                            <button type="button" className="btn btn2 sm"
                              onClick={() => navigate('/result', { state: { result: e } })}>
                              <Eye size={16} aria-hidden="true" /> View
                            </button>
                            <button type="button" className="btn btn2 sm"
                              onClick={() => handleDelete(e.id)}>
                              <Trash2 size={16} aria-hidden="true" /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </section>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete all history?"
        message="This removes all saved analyses from this browser. This cannot be undone."
        confirmLabel="Delete all"
        danger
        onConfirm={handleConfirmClear}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}