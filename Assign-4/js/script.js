// API_Key: X1dnmimpGAB5DLzRObFOCqQWB5exZtgD

const API_KEY = "X1dnmimpGAB5DLzRObFOCqQWB5exZtgD";
const SEARCH_URL = "https://api.giphy.com/v1/gifs/search";
const TRENDING_URL = "https://api.giphy.com/v1/gifs/trending";

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const trendingBtn = document.querySelector("#trending-btn");
const randomBtn = document.querySelector("#random-btn");
const ratingFilter = document.querySelector("#rating-filter");
const statusMessage = document.querySelector("#status-message");
const resultsContainer = document.querySelector("#results");
const showFavoritesBtn = document.querySelector("#show-favorites-btn");
const clearFavoritesBtn = document.querySelector("#clear-favorites-btn");
const favoritesPreview = document.querySelector("#favorites-preview");

const randomTopics = [
    "cats",
    "dogs",
    "happy",
    "coding",
    "coffee",
    "funny",
    "dance",
    "celebration",
    "guinea pigs",
    "weekend"
];

let currentGifs = [];

function setStatus(message) {
    statusMessage.textContent = message;
}

function getFavorites() {
    const savedFavorites = localStorage.getItem("giphyFavorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
}

function savedFavorites(favorites) {
    localStorage.setItem("giphyFavorites", JSON.stringify(favorites));
}

function updateFavoritesPreview() {
    const favorites = getFavorites();

    if (favorites.length === 0) {
        favoritesPreview.innerHTML = "<p>No favorites saved yet.</p>";
        return;
    }

    favoritesPreview.innerHTML = favorites
        .slice(0, 8)
        .map(
            (gif) => `
                <div class="favorite-thumb">
                    <img src="${gif.image}" alt="${gif.title}">
                    <p>${gif.title}</p>
                </div>    
            `
        )
        .join("");
}

function createGifCard(gif) {
    
}