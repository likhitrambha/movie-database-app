import {useEffect, useState} from 'react'
import MovieCard from '../MovieCard'
import './index.css'

const API_KEY = 'c954de59585b329f53e222c31b135061'

const SearchMovies = props => {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const {match} = props
  const {query} = match.params

  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoading(true)

      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1`,
      )

      const data = await response.json()

      setMovies(data.results || [])
      setIsLoading(false)
    }

    fetchMovies()
  }, [query])

  if (isLoading) {
    return <h1>Loading...</h1>
  }

  return (
    <div className="movies-container">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default SearchMovies
