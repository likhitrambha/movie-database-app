import {useEffect, useState} from 'react'
import './index.css'

const API_KEY = 'c954de59585b329f53e222c31b135061'

const MovieDetails = props => {
  const [movie, setMovie] = useState({})
  const [cast, setCast] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const {match} = props
  const {id} = match.params

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setIsLoading(true)

      const movieResponse = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`,
      )

      const movieData = await movieResponse.json()

      setMovie(movieData)

      const castResponse = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
      )

      const castData = await castResponse.json()

      setCast(castData.cast || [])

      setIsLoading(false)
    }

    fetchMovieDetails()
  }, [id])

  if (isLoading) {
    return <h1>Loading...</h1>
  }

  return (
    <div className="movie-details-container">
      <div className="movie-section">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : 'https://via.placeholder.com/300x450?text=No+Image'
          }
          alt={movie.title}
          className="movie-poster"
        />

        <div>
          <h1>{movie.title}</h1>

          <p>Rating: {movie.vote_average}</p>

          <p>Release Date: {movie.release_date}</p>

          <p>Runtime: {movie.runtime} mins</p>

          <p>{movie.overview}</p>
        </div>
      </div>

      <h2 className="cast-heading">Cast</h2>

      <div className="cast-container">
        {cast.map(each => (
          <div className="cast-card" key={each.cast_id}>
            <img
              src={
                each.profile_path
                  ? `https://image.tmdb.org/t/p/w300${each.profile_path}`
                  : 'https://via.placeholder.com/150x200?text=No+Image'
              }
              alt={each.original_name}
              className="cast-image"
            />

            <p>{each.original_name}</p>

            <p>{each.character}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieDetails
