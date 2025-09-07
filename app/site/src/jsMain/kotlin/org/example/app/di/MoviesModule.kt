package org.example.app.di

import io.ktor.client.*
import io.ktor.client.engine.js.*
import io.ktor.client.plugins.contentnegotiation.*
import io.ktor.serialization.kotlinx.json.*
import kotlinx.serialization.json.Json
import org.example.app.data.remote.MovieRepositoryImpl
import org.example.app.data.remote.TmdbApiImpl
import org.example.app.data.repository.MovieRepository
import org.example.app.data.repository.TmdbApi
import org.koin.dsl.module

val moviesModule = module {
    single {
        HttpClient(Js) {
            install(ContentNegotiation) {
                json(
                    Json {
                        ignoreUnknownKeys = true
                        isLenient = true
                    }
                )
            }
        }
    }
    single<TmdbApi> { TmdbApiImpl(get(), apiKey = "") }
    single<MovieRepository> { MovieRepositoryImpl(get()) }
}



