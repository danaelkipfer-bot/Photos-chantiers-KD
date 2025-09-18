import React, { useEffect, useState } from 'react'
import { uploadPhoto, createSite, fetchSites, fetchPhotos } from './firebase'

export default function App(){
  const [sites, setSites] = useState([])
  const [selectedSite, setSelectedSite] = useState(null)
  const [siteName, setSiteName] = useState('')
  const [file, setFile] = useState(null)
  const [note, setNote] = useState('')
  const [photos, setPhotos] = useState([])

  useEffect(()=>{ loadSites(); loadPhotos(); }, [])

  async function loadSites(){ setSites(await fetchSites()) }
  async function loadPhotos(siteId){ setPhotos(await fetchPhotos(siteId)) }

  async function handleCreateSite(e){ e.preventDefault(); if(!siteName) return; await createSite(siteName); setSiteName(''); loadSites() }

  async function handleUpload(e){ e.preventDefault(); if(!file) return alert('Choisis une photo'); await uploadPhoto(file, selectedSite, note); setFile(null); setNote(''); loadPhotos(selectedSite) }

  return (
    <div className="app">
      <header>
        <h1>Chantier Photo (Firebase)</h1>
        <p>Prends des photos sur chantier — accessible depuis ton ordi.</p>
      </header>

      <section className="controls">
        <form onSubmit={handleCreateSite} className="new-site">
          <input placeholder="Nouveau chantier" value={siteName} onChange={e=>setSiteName(e.target.value)} />
          <button>Créer</button>
        </form>

        <div className="select-site">
          <label>Chantier</label>
          <select value={selectedSite || ''} onChange={e=>{ setSelectedSite(e.target.value || null); loadPhotos(e.target.value || null) }}>
            <option value="">— Tous les chantiers —</option>
            {sites.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>

        <form onSubmit={handleUpload} className="upload">
          <input type="file" accept="image/*" capture="environment" onChange={e=>setFile(e.target.files[0])} />
          <input placeholder="Note (facultatif)" value={note} onChange={e=>setNote(e.target.value)} />
          <button>Envoyer la photo</button>
        </form>
      </section>

      <section className="gallery">
        {photos.length === 0 && <p>Aucune photo</p>}
        <div className="grid">
          {photos.map(p => (
            <div key={p.id} className="card">
              <img src={p.url} alt={p.note || ''} />
              <div className="meta">
                <div className="site">{p.site_id || '—'}</div>
                <div className="note">{p.note}</div>
                <div className="date">{p.taken_at ? new Date(p.taken_at.seconds ? p.taken_at.seconds * 1000 : p.taken_at).toString() : ''}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <small>Ouvre l'URL sur iPhone Safari → Partager → Ajouter à l'écran d'accueil.</small>
      </footer>
    </div>
  )
}
