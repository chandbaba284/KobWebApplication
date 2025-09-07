package org.example.app

import org.example.app.data.repository.MovieRepository
import org.koin.core.component.KoinComponent
import org.koin.core.component.inject

object AppServices : KoinComponent {
    val myService: MovieRepository by inject()
}