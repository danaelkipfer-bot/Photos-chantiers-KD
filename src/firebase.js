import { initializeApp } from 'firebase/app'
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { getFirestore, collection, addDoc, query, where, getDocs, orderBy } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const storage = getStorage(app)
export const db = getFirestore(app)

export async function uploadPhoto(file, siteId, note) {
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2,8)}-${file.name}`
  const photosRef = ref(storage, `photos/${filename}`)
  await uploadBytes(photosRef, file)
  const url = await getDownloadURL(photosRef)
  const doc = await addDoc(collection(db, 'photos'), {
    site_id: siteId || null,
    url,
    note: note || null,
    taken_at: new Date()
  })
  return { id: doc.id, url }
}

export async function createSite(name) {
  const doc = await addDoc(collection(db, 'sites'), { name, created_at: new Date() })
  return { id: doc.id, name }
}

export async function fetchSites() {
  const q = query(collection(db, 'sites'), orderBy('created_at', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function fetchPhotos(siteId) {
  let q
  if (siteId) q = query(collection(db, 'photos'), where('site_id', '==', siteId))
  else q = query(collection(db, 'photos'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}
