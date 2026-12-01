import { useRef, useState } from 'react'
import { ACCEPTED_EXTENSIONS, MAX_SIZE_MB } from '../config'
import { Upload } from 'lucide-react'

export default function UploadBox({ onFile }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  function handleFiles(files) {
    const file = files && files[0]
    if (file) onFile(file)
  }

  return (
    <div
      className={dragging ? 'drop drag' : 'drop'}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleFiles(e.dataTransfer.files)
      }}
    >
      <Upload size={32} className="dropico" aria-hidden="true" />
      <p>Drag and drop an audio file here, or</p>
      <button type="button" className="btn btn2" onClick={() => inputRef.current.click()}>
        Choose file
      </button>
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={ACCEPTED_EXTENSIONS.map((e) => '.' + e).join(',')}
        onChange={(e) => { handleFiles(e.target.files); e.target.value = '' }}
      />
      <p className="hint">
        Supported: {ACCEPTED_EXTENSIONS.join(', ').toUpperCase()} · Max {MAX_SIZE_MB} MB
      </p>
    </div>
  )
}