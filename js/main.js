const API_KEY = "YOUR_OMDB_API_KEY";
   // 🔑 Replace this
const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const movieList = document.getElementById("movieList");
const errorMsg = document.getElementById("errorMsg");

searchBtn.addEventListener("click", searchMovie);
movieInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchMovie();
});

function searchMovie() {
    const query = movieInput.value.trim();

    if (query === "") {
        errorMsg.textContent = "Please enter a movie name!";
        return;
    }

    errorMsg.textContent = "";
    movieList.innerHTML = "";

    fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`)
        .then(response => response.json())
        .then(data => {
            if (data.Response === "False") {
                errorMsg.textContent = "No movies found!";
                return;
            }
            displayMovies(data.Search);
        })
        .catch(() => {
            errorMsg.textContent = "Something went wrong!";
        });
}

function displayMovies(movies) {
    movies.forEach(movie => {
        const poster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image";

        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${poster}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year} • ${movie.Type}</p>
        `;

        movieList.appendChild(card);
    });
}
