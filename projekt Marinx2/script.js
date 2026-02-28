let movies = [];

fetch("data.json")
    .then(response => response.json())
    .then(data => {
        movies = data;
        displayMovies(movies);
        displayTopMovies(movies);
    });
function displayTopMovies(movies) {
  const topContainer = document.getElementById("top-movies");
  topContainer.innerHTML = "";

  const top3 = movies
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  top3.forEach(movie => {
    const div = document.createElement("div");
    div.className = "col-md-4";

    div.innerHTML = `
      <div class="card border-warning">
        <div class="card-body">
          <h5 class="card-title">${movie.title}</h5>
          <p><strong>Ocjena:</strong> ${movie.rating}</p>
          <p>${movie.description}</p>
        </div>
      </div>
    `;

    topContainer.appendChild(div);
  });
}
function displayMovies(movieArray) {
    const movieList = document.getElementById("movie-list");
    movieList.innerHTML = "";

    movieArray.forEach(movie => {
        const card = document.createElement("div");
        card.className = "col-md-4";

        card.innerHTML = `
            <div class="card h-100" style="cursor: pointer;">
                <div class="card-body">
                    <h5 class="card-title">${movie.title}</h5>
                    <p class="card-text">Godina: ${movie.year}</p>
                    <p class="card-text">Žanr: ${movie.genre}</p>
                </div>
            </div>
        `;

        
        card.addEventListener("click", function () {
            showMovieDetails(movie);
        });

        movieList.appendChild(card);
    });
}



document.getElementById("search").addEventListener("input", function (e) {
    const value = e.target.value.toLowerCase();

    const filteredMovies = movies.filter(movie =>
        movie.title.toLowerCase().includes(value)
    );

    displayMovies(filteredMovies);
});
function showMovieDetails(movie) {
    const details = document.getElementById("movie-details");

    details.innerHTML = `
        <h3>🎬 ${movie.title}</h3>
        <p><strong>Godina:</strong> ${movie.year}</p>
        <p><strong>Žanr:</strong> ${movie.genre}</p>
        <p><strong>Opis:</strong> ${movie.description}</p>
    `;
}
