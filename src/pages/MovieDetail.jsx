// src/pages/MovieDetail.jsx

import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { get } from '../data/httpclient'

const IMG_BASE = 'https://image.tmdb.org/t/p/w500'

export function MovieDetail() {
  const { id } = useParams()          // ← Extrae de forma dinámica el :id de la URL
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    get(`/movie/${id}`).then(setMovie)
  }, [id]) // Si el ID cambia, vuelve a ejecutar el efecto para buscar la nueva película

  if (!movie) return <p>Cargando detalle...</p>

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <Link to='/'>← Volver</Link>
      <h1>{movie.title}</h1>
      <img src={IMG_BASE + movie.poster_path} alt={movie.title} style={{ width: '200px' }} />
      <p>{movie.overview}</p>
      <p>⭐ {movie.vote_average.toFixed(1)}  |  {movie.release_date}</p>
    </div>
  )
}