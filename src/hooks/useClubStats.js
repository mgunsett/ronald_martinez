import { useState, useEffect } from 'react'
import { isFirebaseConfigured } from '../lib/firebase'

// Goles y partidos por club (players/{slug}/stats/clubs), para que la
// sincronización con API-Football del panel los mantenga al día. Formato:
//   { 'Vélez Sarsfield': { goles: 9, partidos: 10 }, 'Talleres': { … }, … }
// Las claves son el `name` de cada club en playerData.clubs.
// null mientras carga o si no hay datos: se usan `goals` y `apps` de playerData.
let request = null
function loadClubs() {
  if (!request) {
    request = Promise.all([import('firebase/firestore'), import('../lib/firebase')])
      .then(([{ getDoc }, { playerStatsDoc }]) => getDoc(playerStatsDoc('clubs')))
      .then((snap) => (snap.exists() ? snap.data() : null))
      .catch(() => null)
  }
  return request
}

export default function useClubStats() {
  const [clubs, setClubs] = useState(null)
  useEffect(() => {
    if (!isFirebaseConfigured) return
    let cancelled = false
    loadClubs().then((data) => { if (!cancelled && data) setClubs(data) })
    return () => { cancelled = true }
  }, [])
  return clubs
}
