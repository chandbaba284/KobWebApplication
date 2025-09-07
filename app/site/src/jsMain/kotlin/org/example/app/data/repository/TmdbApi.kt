package org.example.app.data.repository

import org.example.app.data.model.Movie
import org.example.app.data.model.MovieResponse

interface TmdbApi {
    suspend fun getPopularMovies(page: Int = 1): MovieResponse
    suspend fun getTopRatedMovies(page: Int =1) : MovieResponse
}