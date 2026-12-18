export type Rating = "G" | "PG" | "PG-13" | "R"
export interface Movie {
  id: number | string
  title: string
  synopsis: string
  posterUrl: string | null
  releaseDate: string | number
  averageCriticRating: number | null

}

export interface MovieReviewResponse {
    id: number 
    movieId: number | string
    rating: number
    comment: string
    createdAtUtc: string
    creatorName: string
    }

export interface MovieDetailsResponse {
    id: number
    title: string
    synopsis: string
    averageCriticRating: number | null
    criticReviewCount: number
    reviews: MovieReviewResponse[]
    posterUrl: string | null
    runtime: number | null
    releaseDate: string | number
    }
