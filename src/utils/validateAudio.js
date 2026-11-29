import { ACCEPTED_EXTENSIONS, MAX_SIZE_MB } from '../config'

// Returns an error message, or null if the file is valid.
export function validateAudio(file) {
  const ext = file.name.split('.').pop().toLowerCase()
  if (!ACCEPTED_EXTENSIONS.includes(ext)) {
    return `Unsupported format. Please upload: ${ACCEPTED_EXTENSIONS.join(', ').toUpperCase()}.`
  }
  if (file.size === 0) return 'This file is empty.'
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return `File is too large. Maximum size is ${MAX_SIZE_MB} MB.`
  }
  return null
}