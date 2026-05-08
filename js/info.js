//Lấy movie id từ url
const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get('id');
// alert(movieId);

import { TMDB_API_KEY } from "./config.js";

const options = { method: 'GET', headers: { accept: 'application/json' } };

fetch(`https://api.themoviedb.org/3/movie/${movieId}?language=en-US&api_key=${TMDB_API_KEY}`, options)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        renderMovieInfo(data);
    })
    .catch(err => console.error(err));

//Tags: render tags to html

//Overview: render movies to html
fetch(`https://api.themoviedb.org/3/movie/${movieId}?language=en-US&page=1&api_key=${TMDB_API_KEY}`, options)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        renderMovieInfo(data);
    })
    .catch(err => console.error(err));

//Cast: render cast to html
fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?language=en-US&api_key=${TMDB_API_KEY}`, options)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        renderCast(data.cast);
    })
    .catch(err => console.error(err));

//Similar movies: render similar movies to html
fetch(`https://api.themoviedb.org/3/movie/${movieId}/similar?language=en-US&page=1&api_key=${TMDB_API_KEY}`, options)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        renderSimilarMovies(data.results);
    })
    .catch(err => console.error(err));

function renderMovieInfo(movie) {
    const movieContainer = document.querySelector('.movie-container');
    const html = `
                <div class="movie-poster">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
                </div>

                <div class="movie-info">
                    <div class="watch-badge">
                        <i class="fa-regular fa-circle-play"></i>
                        <span>Watch Now</span>
                    </div>

                    <h1>${movie.title}</h1>

                    <p>${movie.overview}</p>

                    <div class="release-date">Release Date: ${movie.release_date}</div>

                    <div class="genres">
                        <span class="genre-tag">Science Fiction</span>
                        <span class="genre-tag">Adventure</span>
                    </div>
                </div>
    `;
    movieContainer.innerHTML = html;
}

function renderCast(cast) {
    const castContainer = document.querySelector('.casts-grid');
    let html = '';
    cast.slice(0, 5).forEach(actor => {
        html += `
            <div class="cast-card">
                <img src="https://image.tmdb.org/t/p/w500${actor.profile_path}" alt="${actor.name}">
                <div class="cast-name">${actor.name}</div>
                <div class="character-name">as ${actor.character}</div>
            </div>
        `;
    });
    castContainer.innerHTML = html;
}

function renderSimilarMovies(movies) {
    const similarContainer = document.querySelector('.similar-grid');
    let html = '';
    movies.slice(0, 5).forEach(movie => {
        html += `
            <a class="similar-card" href="./info.html?id=${movie.id}">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
                <div class="similar-title">${movie.title}</div>
            </a>
        `;
    });
    similarContainer.innerHTML = html;
}