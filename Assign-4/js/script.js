// API_Key: o9FS1OwD32ATOnmZvtRGPIYiQe0ywMIq

const API_KEY = "o9FS1OwD32ATOnmZvtRGPIYiQe0ywMIq";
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
    const title = gif.title && gif.title.trim() ? gif.title : "Untitled GIF";
    const username = gif.username && gif.username.trim() ? gif.username : "Unknown";
    const rating = gif.rating ? gif.rating.toUpperCase() : "N/A";
    const imageUrl = 
        gif.images?.fixed_height?.url ||
        gif.images?.downsized?.url ||
        gif.images?.original?.url ||
        "";
    const giphyPage = gif.url || "#";
    
    return `
        <article class="gif-card">
            <img src="${imageUrl}" alt="${title}">
            <div class="gif-info">
                <h3>${title}</h3>
                <div class="gif-meta">
                    <p><strong>Username:</strong> ${username}</p>
                    <p><strong>Rating:</strong> ${rating}</p>
                    <p><strong>ID:</strong> ${gif.id}</p>
                </div>
                <div class="card-actions">
                    <button class="favorite-btn" data-id="${gif.id}">Save Favorite</button>
                    <a class="open-btn" href="${giphyPage}" target="_blank" rel="noopener noreferrer">Open on GIPHY</a>
                </div>
            </div>
        </article>
    `;
}

function renderGifs(gifs) {
    if (!gifs || gifs.length === 0) {
        resultsContainer.innerHTML = "<p>No GIFs found.</p>";
        return;
    }

    resultsContainer.innerHTML = gifs.map(createGifCard).join("");
}

function filterByRating(gifs) {
    const selectedRating = ratingFilter.value;

    if (selectedRating === "all") {
        return gifs;
    }

    return gifs.filter((gif) => gif.rating === selectedRating);
}

async function fetchTrendingGifs() {
    try {
        setStatus("Loading trending GIFs...");
        resultsContainer.innerHTML = "";

        const response = await fetch(`${TRENDING_URL}?api_key=${API_KEY}&limit=12`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        currentGifs = data.data || [];

        const filteredGifs = filterByRating(currentGifs);
        renderGifs(filteredGifs);

        setStatus(`Showing ${filteredGifs.length} trending GIFs.`);
    } catch (error) {
        setStatus("Sorry, something went wrong while loading trending GIFs.");
        resultsContainer.innerHTML = `<p>Error: ${error.message}</p>`;
    }
}

async function searchGifs(query) {
    try {
        setStatus(`Searching for "${query}"...`);
        resultsContainer.innerHTML = "";

        const encodedQuery = encondeURIComponent(query);
        const response = await fetch(
            `${SEARCH_URL}?api_key=${API_KEY}&q=${encodedQuery}&limit=12`
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        currentGifs = data.data || [];

        const filteredGifs = filterByRating(currentGifs);
        renderGifs(filteredGifs);

        setStatus(`Showing ${filteredGifs.length} result(s) for "${query}".`);
    } catch (error) {
        setStatus("Sorry, something went wrong while searching.");
        resultsContainer.innerHTML = `<p>Error: ${error.message}</p>`;
    } 
}

function savedFavoritesById(gifId) {
    const selectedGif = currentGifs.find((gif) => gif.id === gifId);

    if (!selectedGif) {
        return;
    }

    const favorites = getFavorites();
    const alreadySaved = favorites.some((gif) => gif.id === gifId);

    if (alreadySaved) {
        alert("That GIF is already in your favorites.");
        return;
    }

    const favoriteGif = {
        id: selectedGif.id,
        title: selectedGif.title && selectedGif.title.trim() ? selectedGif.title : "Untitled GIF",
        image:
            selectedGif.images?.fixed_height?.url ||
            selectedGif.images?.downsized?.url ||
            selectedGif.images?.original?.url ||
            ""
    };

    favorites.push(favoriteGif);
    savedFavorites(favorites);
    updateFavoritesPreview();

    alert("GIF ssaved to favorites.");
}

function showFavoritesOnly() {
    const favorites = getFavorites();

    setStatus(`Showing ${favorites.length} favorite GIF(s).`);

    if (favorites.length === 0) {
        resultsContainer.innerHTML = "<p>You have no saved favorites yet.</p>"
        return;
    }

    resultsContainer.innerHTML = favorites
        .map(
            (gif) => `
                <article class="gif-card">
                    <img src="${gif.image}" alt="${gif.title}">
                    <div class="gif-info">
                        <h3>${gif.title}</h3>
                        <div class="gif-meta">
                            <p><strong>Saved Favorite</strong></p>
                        </div>
                    </div>
                </article>
            `
        )
        .join("");
}

function clearFavorites() {
    localStorage.removeItem("giphyFavorites");
    updateFavoritesPreview();
    setStatus("Favorites cleared.");
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (!query) {
        setStatus("Plesse enter a search term.");
        return;
    }

    searchGifs(query);
});

trendingBtn.addEventListener("click", () => {
    fetchTrendingGifs();
});

randomBtn.addEventListener("click", () => {
    const randomTopic = 
        randomTopics[Math.floor(Math.random() * randomTopics.length)];
    searchInput.value = randomTopic;
    searchGifs(randomTopic);    
});

ratingFilter.addEventListener("change", () => {
    const filteredGifs = filterByRating(currentGifs);
    renderGifs(filteredGifs);

    if (currentGifs.length === 0) {
        setStatus("No GIFs loaded yet.");
    } else {
        setStatus(`Showing ${filteredGifs.length} filtered GIF(s).`);
    }
});

showFavoritesBtn.addEventListener("click", () => {
  showFavoritesOnly();
});

clearFavoritesBtn.addEventListener("click", () => {
  clearFavorites();
});

resultsContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("favorite-btn")) {
    const gifId = event.target.dataset.id;
    saveFavoriteById(gifId);
  }
});

updateFavoritesPreview();
fetchTrendingGifs();