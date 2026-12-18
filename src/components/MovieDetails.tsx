import {useEffect, useState} from "react"
import type { MovieDetailsResponse } from "../types" 
import { Link, useParams } from "react-router-dom"

const API_URL = "https://localhost:7243/api/movies" // API endpoint for movie

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>() // get the movie ID from the URL
  const [movie, setMovie] = useState<MovieDetailsResponse | null>(null) // useState variable to store the movie data from API
  const [loading, setLoading] = useState(true) // useState variable to track loading state
 const [error, setError] = useState("") // useState variable to track error state]

 useEffect(() => {
     async function loadMovie() {
         if (!id) {
                          setError("No movie ID provided")
                          setLoading(false)
                          return
         }
         try {
             setLoading(true)
             setError("")
             const response = await fetch(
                 `${API_URL}/${encodeURIComponent(id)}`)

             if (!response.ok) throw new Error(`Request failed: ${response.status}`)
             setMovie(await response.json() as MovieDetailsResponse)
         } 
         catch (err) {
             setError(err instanceof Error ? err.message : "Unknown error")
         } 
         finally {
             setLoading(false)
         }
     }

        loadMovie()
        }, [id])

        if (loading) return <main className="page"><p>Loading...</p></main>
    if (error || !movie) {
        return (
            <main className="page">
                <p>Movie not found</p>
                {error && <p>Error: {error}</p>}
                <Link to="/" className="back-link">Back to Home</Link>
            </main>
        )
    }

    const releaseDate = movie.releaseDate
        ? new Date(movie.releaseDate).toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
        })
        : null

    const runtime =
        movie.runtime != null
            ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
            : null
    return (
        <main className="page movie-details">
            <div className="movie-details__header">
                <h2>{movie.title}</h2>
                <p className="movie-meta">
                    {releaseDate && <span>{releaseDate}</span>}
                    {releaseDate && runtime && <span aria-hidden="true"> · </span>}
                    {runtime && <span>{runtime}</span>}
                </p>
            </div>
            <div className={movie.posterUrl ? "movie-details__layout" : "movie-details__layout movie-details__layout--no-poster"}>
                {movie.posterUrl && (
                    <img
                        className="movie-details__poster"
                        src={movie.posterUrl}
                        alt={`Poster for ${movie.title}`}
                    />
                )}
                <div className="movie-details__content">
                    {movie.synopsis && <p>{movie.synopsis}</p>}
                    <p className="movie-details__rating">
                        Average critic rating: {" "}
                        {movie.averageCriticRating == null
                            ? "N/A"
                            : `${movie.averageCriticRating.toFixed(1)} / 5`}
                        {" · "}{movie.criticReviewCount} review(s)
                    </p>

                    <section className="movie-details__reviews">
                        <h3>Critic reviews</h3>
                        {movie.reviews.length === 0 ? (
                            <p>No published critic reviews yet.</p>
                        ) : (
                            <ul className="reviews-list">
                                {movie.reviews.map((review) => (
                                    <li className="review-card" key={review.id}>
                                        <strong>{review.rating}/5</strong> — {review.comment}
                                        <br />
                                        <small>
                                            by {review.creatorName} on{" "}
                                            {new Date(review.createdAtUtc).toLocaleDateString()}
                                        </small>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            </div>
            <Link to="/" className="back-link">← Back to all movies</Link>
        </main>
    )
}