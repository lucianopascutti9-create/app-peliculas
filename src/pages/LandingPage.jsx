// src/pages/LandingPage.jsx

import { useState, useEffect } from 'react'
import { get } from '../data/httpclient'
import { MovieCard } from '../components/MovieCard'

export function LandingPage() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    get('/movie/popular')
      .then((data) => {
        setMovies(data.results)
        setLoading(false)
      })
  }, [])  // ← El array vacío [] asegura que solo se ejecute una vez al montar el componente

  if (loading) return <p>Cargando...</p>

  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem', padding:'1rem' }}>
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  )
}