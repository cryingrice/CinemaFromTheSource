export type Rating = "G" | "PG" | "PG-13" | "R"
export interface Movie {
  id: number | string
  title: string
  synopsis: string
  posterUrlUrl: string
  releaseDate: string | number
  ReleaseDate: string | number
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
    }
