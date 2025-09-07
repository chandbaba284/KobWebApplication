package org.example.app.pages

import androidx.compose.runtime.Composable
import com.varabyte.kobweb.compose.css.Overflow
import com.varabyte.kobweb.compose.foundation.layout.Box
import com.varabyte.kobweb.compose.foundation.layout.Column
import com.varabyte.kobweb.compose.foundation.layout.Row
import com.varabyte.kobweb.compose.ui.Modifier
import com.varabyte.kobweb.compose.ui.modifiers.*
import com.varabyte.kobweb.compose.ui.toAttrs
import com.varabyte.kobweb.silk.components.text.SpanText
import org.example.app.data.model.Movie
import org.jetbrains.compose.web.css.Color
import org.jetbrains.compose.web.css.px
import org.jetbrains.compose.web.dom.H3
import org.jetbrains.compose.web.dom.Img
import org.jetbrains.compose.web.dom.Text

@Composable
fun MovieCard(movie: Movie) {
    Box(
        modifier = Modifier
            .width(150.px)
            .height(225.px)
            .padding(4.px)
            .backgroundColor(Color.gray)
    ) {
        Img(
            src = "https://image.tmdb.org/t/p/w500${movie.posterPath}",
            attrs = Modifier.fillMaxSize().toAttrs()
        )
    }
}

@Composable
fun MovieRow(title: String, movies: List<Movie>) {
    Column {
        H3 { Text(title) }
        Row(
            modifier = Modifier
                .overflow(Overflow.Scroll)
                .gap(8.px)
                .height(225.px)
        ) {
            movies.forEach { MovieCard(it) }
        }
    }
}

@Composable
fun HeroBanner(movie: Movie) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(400.px)
            .backgroundColor(Color.black)
    ) {
        Img(
            src = "https://image.tmdb.org/t/p/original${movie.backdropPath}",
            attrs = Modifier.fillMaxSize().toAttrs()
        )
        SpanText(
            text = movie.title,
            modifier = Modifier.padding(16.px)
        )
    }
}