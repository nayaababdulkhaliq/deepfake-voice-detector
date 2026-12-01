const key = (uid) => `history:${uid}`

export function getHistory(uid) {
  try {
    const raw = localStorage.getItem(key(uid))
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function save(uid, list) {
  try {
    localStorage.setItem(key(uid), JSON.stringify(list))
  } catch {
    // storage full or blocked: ignore
  }
}

export function addHistory(uid, entry) {
  save(uid, [entry, ...getHistory(uid)].slice(0, 50))
}

export function removeHistory(uid, id) {
  const list = getHistory(uid).filter((e) => e.id !== id)
  save(uid, list)
  return list
}

export function clearHistory(uid) {
  save(uid, [])
}