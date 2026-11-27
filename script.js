// Unsplash API Access Key
const accessKey = "";

// HTML Elements
const formEl = document.getElementById("search-form");
const searchInputEl = document.getElementById("search-input");
const searchResultsEl = document.getElementById("search-results");
const showMoreButtonEl = document.getElementById("show-more-button");
const statusMessageEl = document.getElementById("status-message");

// Variables
let inputData = "";
let page = 1;
let totalPages = 0;
let isLoading = false;

// Fetch and display images
async function searchImages(loadMore = false) {

    if (isLoading) return;

    inputData = searchInputEl.value.trim();

    // Check empty search
    if (!inputData) {
        statusMessageEl.textContent = "Please enter a search term!";
        return;
    }

    // Reset results for a new search
    if (!loadMore) {
        page = 1;
        totalPages = 0;
        searchResultsEl.innerHTML = "";
    }

    isLoading = true;
    showMoreButtonEl.hidden = true;
    statusMessageEl.textContent = "Loading images...";

    try {

        // Unsplash API URL
        const url = `https://api.unsplash.com/search/photos?page=${page}&query=${encodeURIComponent(inputData)}&per_page=9&client_id=${accessKey}`;

        const response = await fetch(url);

        // Check API response
        if (!response.ok) {
            throw new Error("Unable to fetch images. Please try again.");
        }

        const data = await response.json();

        const results = data.results;
        totalPages = data.total_pages;

        // Check if images are available
        if (results.length === 0 && page === 1) {
            statusMessageEl.textContent = "No images found!";
            return;
        }

        // Display image cards
        results.forEach((result) => {

            const imageWrapper = document.createElement("div");
            imageWrapper.classList.add("search-result");

            const image = document.createElement("img");
            image.src = result.urls.small;
            image.alt = result.alt_description || inputData;
            image.loading = "lazy";

            const imageLink = document.createElement("a");
            imageLink.href = result.links.html;
            imageLink.target = "_blank";
            imageLink.rel = "noopener noreferrer";
            imageLink.textContent =
                result.alt_description || "View image on Unsplash";

            imageWrapper.appendChild(image);
            imageWrapper.appendChild(imageLink);

            searchResultsEl.appendChild(imageWrapper);

        });

        // Update status and page number
        statusMessageEl.textContent = `Showing results for "${inputData}"`;

        page++;

        // Show button if more pages are available
        showMoreButtonEl.hidden = page > totalPages;

    } catch (error) {

        statusMessageEl.textContent = error.message;

    } finally {

        isLoading = false;

    }
}

// Handle search form submission
formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    searchImages();
});

// Load more images
showMoreButtonEl.addEventListener("click", () => {
    searchImages(true);
});