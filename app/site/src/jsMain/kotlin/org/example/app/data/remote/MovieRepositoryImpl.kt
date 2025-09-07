package org.example.app.data.remote

import org.example.app.data.model.Movie
import org.example.app.data.repository.MovieRepository
import org.example.app.data.repository.TmdbApi

class MovieRepositoryImpl(private val api: TmdbApi) : MovieRepository {
    override suspend fun fetchPopularMovies(page: Int): List<Movie> {
        return api.getPopularMovies(page).results
    }

    override suspend fun topRatedMovies(page: Int): List<Movie> {
        return api.getTopRatedMovies(page).results
    }
}