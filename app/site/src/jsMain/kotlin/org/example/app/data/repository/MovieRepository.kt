package org.example.app.data.repository

import org.example.app.data.model.Movie
import org.example.app.data.model.MovieResponse

interface MovieRepository {
    suspend fun fetchPopularMovies(page: Int = 1) : List<Movie>
    suspend fun topRatedMovies(page: Int = 1) : List<Movie>
}