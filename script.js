const movieInput = document.querySelector("#movieInput");
const navLink = document.querySelectorAll(" nav ul li a");
const moviesSec = document.querySelector("#moviesSection");
const watchListSec = document.querySelector("#watchListSection");

const mobileMenu = document.querySelector("#mobilemenu");
const navLinks = document.querySelector("#navLinks");
const detailsContainer = document.querySelector("#detailsContainer");
const BASE_URL = "https://ghibliapi.vercel.app";

let movies = [];
let watchList = [];

async function fetchMovies() {
  try {
    const response = await fetch(`${BASE_URL}/films/`);
    if (!response.ok) {
      showError();
    }
    const data = await response.json();
    movies = data;
    movies.forEach((movie) => {
      console.log(movie);
    });
    if (moviesSec) displayMovies();
  } catch (error) {
    console.log(error.message);
  }
}

fetchMovies();

function displayMovies(movieList = movies) {
  moviesSec.innerHTML = "";
  movieList.forEach((movie) => {
    const movieBox = document.createElement("div");
    movieBox.classList.add("movie-box");

    const movieImg = document.createElement("img");
    movieImg.classList.add("movie-image");
    movieImg.src = movie.image;

    movieImg.addEventListener("click", () => {
      showMovieDetails(movie);
    });

    const movieHeading = document.createElement("div");
    movieHeading.classList.add("movie-heading");

    const movieTitle = document.createElement("h3");
    movieTitle.classList.add("movie-title");
    movieTitle.textContent = movie.title;

    const saveMovie = document.createElement("i");
    saveMovie.classList.add("fa-regular", "fa-bookmark");
    saveMovie.id = "saveMovie";
    saveMovie.setAttribute("aria-hidden", "true");

    const movieDetail = document.createElement("div");
    movieDetail.classList.add("movie-detail");

    const movieDate = document.createElement("p");
    movieDate.classList.add("movie-date");
    movieDate.textContent = movie.release_date;

    const movieRating = document.createElement("p");
    movieRating.classList.add("movie-rating");
    const star = document.createElement("i");
    star.classList.add("fa-solid", "fa-star");
    star.setAttribute("aria-hidden", "true");

    movieHeading.append(movieTitle, saveMovie);

    movieRating.append(star, movie.rt_score / 10);

    movieDetail.append(movieDate, movieRating);

    movieBox.append(movieImg, movieHeading, movieDetail);

    moviesSec.appendChild(movieBox);
    saveMovie.addEventListener("click", () => {
      addWatchList(movie);
       const isSaved = watchList.some((item) => {
    return item.title === movie.title;
  });
    
      if (isSaved) {
        saveMovie.classList.add("fa-solid");
        saveMovie.classList.remove("fa-regular");
      } else {
        saveMovie.classList.add("fa-regular");
        saveMovie.classList.remove("fa-solid");
      }
    });
  });
}

function searchMovies() {
  const searchedMovies = movies.filter((movie) => {
    const movieName = movieInput.value.trim().toLowerCase();
    return movie.title.toLowerCase().includes(movieName);
  });
  displayMovies(searchedMovies);
}

movieInput.addEventListener("input", searchMovies);

function setupMobileMenu() {
  mobileMenu.addEventListener("click", () => {
    mobileMenu.classList.toggle("fa-bars");
    mobileMenu.classList.toggle("fa-x");
    navLinks.classList.toggle("active");
  });
  navLinks.addEventListener("click", () => {
    navLinks.classList.remove("active");
    mobileMenu.classList.add("fa-bars");
    mobileMenu.classList.remove("fa-x");
  });
}
setupMobileMenu();

function addWatchList(movie) {
  const isSaved = watchList.some((item) => {
    return item.title === movie.title;
  });
  if (isSaved) {
    return;
  }
  watchList.push(movie);
  displayWatchlistMovies();
}

function displayWatchlistMovies() {
  watchListSec.innerHTML = "";
  watchList.forEach((movie) => {
    const movieBox = document.createElement("div");
    movieBox.classList.add("movie-box");

    const movieImg = document.createElement("img");
    movieImg.classList.add("movie-image");
    movieImg.src = movie.image;

    const movieHeading = document.createElement("div");
    movieHeading.classList.add("movie-heading");

    const movieTitle = document.createElement("h3");
    movieTitle.classList.add("movie-title");
    movieTitle.textContent = movie.title;

    const saveMovie = document.createElement("i");
    saveMovie.classList.add("fa-solid", "fa-bookmark");
    saveMovie.classList.add("save-movie");
    saveMovie.setAttribute("aria-hidden", "true");

    const movieDetail = document.createElement("div");
    movieDetail.classList.add("movie-detail");

    const movieDate = document.createElement("p");
    movieDate.classList.add("movie-date");
    movieDate.textContent = Math.round(movie.release_date);

    const movieRating = document.createElement("p");
    movieRating.classList.add("movie-rating");
    const star = document.createElement("i");
    star.classList.add("fa-solid", "fa-star");
    star.setAttribute("aria-hidden", "true");

    movieHeading.append(movieTitle, saveMovie);

    movieRating.append(star, movie.rt_score / 10);

    movieDetail.append(movieDate, movieRating);

    movieBox.append(movieImg, movieHeading, movieDetail);

    watchListSec.appendChild(movieBox);

    saveMovie.addEventListener("click", () => {
      removeWatchList(movie);
      displayWatchlistMovies(movie);
      const isSaved = watchList.some((item) => item.title === movie.title);
      if (isSaved) {
        saveMovie.classList.add("save-movie");
        saveMovie.classList.add("fa-solid");
        saveMovie.classList.remove("fa-regular");
      } else {
        saveMovie.classList.remove("save-movie");
        saveMovie.classList.remove("fa-solid");
        saveMovie.classList.add("fa-regular");
      }
      displayMovies();
    });
  });
}

function removeWatchList(movie) {
  const removeMovie = watchList.findIndex((item) => {
    return item.title === movie.title;
  });
  watchList.splice(removeMovie, 1);
  displayWatchlistMovies();
}

function showMovieDetails(movie) {
  const overlay = document.createElement("div");
  overlay.classList.add("movie-details-overlay");

  const modal = document.createElement("div");
  modal.classList.add("movie-details-modal");

  const poster = document.createElement("img");
  poster.src = movie.image;
  poster.alt = `${movie.title} poster`;

  const movieInfo = document.createElement("div");
  movieInfo.classList.add("movie-info");

  const title = document.createElement("h1");
  title.textContent = movie.title;

  const metadata = document.createElement("div");
  metadata.classList.add("movie-metadata");

  const rating = document.createElement("p");
  rating.classList.add("movie-rating");

  const star = document.createElement("i");
  star.classList.add("fa-solid", "fa-star");
  rating.append(star, `${movie.rt_score / 10}/10`);

  const runtime = document.createElement("p");
  runtime.classList.add("movie-runtime");
  runtime.textContent = `${ Math.floor(movie.running_time / 60)}hrs`;

  metadata.append(rating, runtime);

  const description = document.createElement("p");
  description.textContent = movie.description;

  const credits = document.createElement("div");
  credits.classList.add("movie-credits");

  const directorCredit = document.createElement("div");
  directorCredit.classList.add("movie-credit");

  const directorHeading = document.createElement("h3");
  directorHeading.textContent = "Director's Name";

  const directorName = document.createElement("p");
  directorName.textContent = movie.director;

  directorCredit.append(directorHeading, directorName);

  const producerCredit = document.createElement("div");
  producerCredit.classList.add("movie-credit");

  const producerHeading = document.createElement("h3");
  producerHeading.textContent = "Producer's Name";

  const producerName = document.createElement("p");
  producerName.textContent = movie.producer;

  producerCredit.append(producerHeading, producerName);

  const releaseCredit = document.createElement("div");
  releaseCredit.classList.add("movie-credit");

  const releaseHeading = document.createElement("h3");
  releaseHeading.textContent = "Release Date";

  const releaseDate = document.createElement("p");
  releaseDate.textContent = movie.release_date;

  releaseCredit.append(releaseHeading, releaseDate);

  credits.append(directorCredit, producerCredit, releaseCredit);
  movieInfo.append(title, metadata, description, credits);

  const closeButton = document.createElement("button");
  closeButton.id = "closeDetails";
  closeButton.type = "button";

  const closeIcon = document.createElement("i");
  closeIcon.classList.add("fa-solid", "fa-close");
  closeButton.appendChild(closeIcon);

  modal.append(poster, movieInfo, closeButton);
  overlay.append(modal);
  detailsContainer.appendChild(overlay);

  closeButton.addEventListener("click", () => overlay.remove());
}
