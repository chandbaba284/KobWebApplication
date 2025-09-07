package org.example.app.data.remote

import io.ktor.client.*
import io.ktor.client.call.*
import io.ktor.client.request.*
import org.example.app.data.model.MovieResponse
import org.example.app.data.repository.TmdbApi

class TmdbApiImpl(
    private val client: HttpClient,
    private val apiKey: String

) : TmdbApi {
    private val baseUrl = "https://api.themoviedb.org/3"
    override suspend fun getPopularMovies(page: Int): MovieResponse {
        return client.get("$baseUrl/movie/popular") {
            url {
                parameters.append("api_key", apiKey)
                parameters.append("language", "en-US")
                parameters.append("page", page.toString())
            }
        }.body()

    }

    override suspend fun getTopRatedMovies(page: Int): MovieResponse {
        return client.get("$baseUrl/movie/top_rated") {
            url {
                parameters.append("api_key", apiKey)
                parameters.append("language", "en-US")
                parameters.append("page", page.toString())
            }
        }.body()
    }
}