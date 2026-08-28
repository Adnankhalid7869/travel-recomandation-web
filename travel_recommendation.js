// ==========================================
// TRAVEL RECOMMENDATION APP
// ==========================================


// Get HTML elements

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");

const clearBtn =
    document.getElementById("clearBtn");

const recommendationResults =
    document.getElementById("recommendationResults");

const recommendationTitle =
    document.getElementById("recommendationTitle");


// Store travel data

let travelData = [];


// ==========================================
// FETCH TRAVEL DATA
// ==========================================

fetch("./travel_recommendation_api.json")

    .then(function(response) {

        if (!response.ok) {

            throw new Error(
                "Could not load travel data."
            );

        }

        return response.json();

    })

    .then(function(data) {

        travelData =
            data.travelRecommendations;

        console.log(
            "Travel data loaded successfully:",
            travelData
        );

    })

    .catch(function(error) {

        console.error(
            "Error loading travel data:",
            error
        );

        recommendationResults.innerHTML = `

            <div class="error-card">

                <div class="error-icon">
                    ⚠️
                </div>

                <h3>
                    Unable to Load Recommendations
                </h3>

                <p>
                    Please check that your JSON file
                    is in the correct folder.
                </p>

            </div>

        `;

    });


// ==========================================
// SEARCH BUTTON
// ==========================================

searchBtn.addEventListener(
    "click",
    function() {

        searchRecommendations();

    }
);


// ==========================================
// ENTER KEY SEARCH
// ==========================================

searchInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            searchRecommendations();

        }

    }
);


// ==========================================
// SEARCH FUNCTION
// ==========================================

function searchRecommendations() {

    const keyword =
        searchInput.value
            .trim()
            .toLowerCase();


    // Empty search

    if (keyword === "") {

        alert(
            "Please enter a destination or keyword."
        );

        searchInput.focus();

        return;

    }


    console.log(
        "Searching for:",
        keyword
    );


    // Filter results

    const results =
        travelData.filter(function(place) {

            return (

                place.name
                    .toLowerCase()
                    .includes(keyword)

                ||

                place.type
                    .toLowerCase()
                    .includes(keyword)

                ||

                place.country
                    .toLowerCase()
                    .includes(keyword)

                ||

                place.description
                    .toLowerCase()
                    .includes(keyword)

            );

        });


    console.log(
        "Search results:",
        results
    );


    displayResults(
        results,
        keyword
    );

}


// ==========================================
// DISPLAY RESULTS
// ==========================================

function displayResults(
    results,
    keyword
) {

    // Clear previous results

    recommendationResults.innerHTML = "";


    // No results

    if (results.length === 0) {

        recommendationTitle.innerHTML = `
            No Results Found
        `;


        recommendationResults.innerHTML = `

            <div class="no-results-card">

                <div class="no-results-icon">
                    🔍
                </div>

                <h3>
                    We couldn't find that destination
                </h3>

                <p>
                    Try searching for
                    <strong>beach</strong>,
                    <strong>temple</strong>,
                    <strong>Japan</strong>,
                    <strong>France</strong>
                    or
                    <strong>Indonesia</strong>.
                </p>

                <button
                    onclick="clearSearch()"
                    class="primary-btn small-btn"
                >
                    Try Again
                </button>

            </div>

        `;

        return;

    }


    // Update title

    recommendationTitle.innerHTML = `
        Results for
        <span>"${keyword}"</span>
    `;


    // Create recommendation cards

    results.forEach(function(place) {

        const card =
            document.createElement("article");


        card.className =
            "recommendation-card";


        // Create images

        let imagesHTML = "";


        place.images.forEach(
            function(image, index) {

                imagesHTML += `

                    <div class="image-wrapper">

                        <img
                            src="${image}"
                            alt="${place.name} - image ${index + 1}"
                            onerror="this.style.display='none'"
                        >

                    </div>

                `;

            }
        );


        // Card HTML

        card.innerHTML = `

            <div class="recommendation-images">

                ${imagesHTML}

                <span class="category-badge">
                    ${getCategoryIcon(place.type)}
                    ${place.type}
                </span>

            </div>


            <div class="recommendation-content">

                <div class="location">

                    <span>
                        📍
                    </span>

                    ${place.country}

                </div>


                <h3>
                    ${place.name}
                </h3>


                <p>
                    ${place.description}
                </p>


                <div class="card-footer">

                    <span class="discover-text">
                        Discover this place
                    </span>

                    <button
                        class="book-recommendation"
                        onclick="bookPlace('${place.name}')"
                    >
                        Book Now →
                    </button>

                </div>

            </div>

        `;


        recommendationResults.appendChild(card);

    });


    // Smooth scroll to results

    document
        .getElementById("recommendations")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ==========================================
// CATEGORY ICON
// ==========================================

function getCategoryIcon(type) {

    if (type === "beach") {

        return "🏝️";

    }

    if (type === "temple") {

        return "🛕";

    }

    if (type === "country") {

        return "🌎";

    }

    return "📍";

}


// ==========================================
// CLEAR SEARCH
// ==========================================

clearBtn.addEventListener(
    "click",
    function() {

        clearSearch();

    }
);


function clearSearch() {

    searchInput.value = "";


    recommendationTitle.innerHTML =
        "Explore Our Recommendations";


    recommendationResults.innerHTML = `

        <div class="welcome-card">

            <div class="welcome-icon">
                🌍
            </div>

            <h3>
                Where would you like to go?
            </h3>

            <p>
                Search for
                <strong>beach</strong>,
                <strong>temple</strong>,
                <strong>Japan</strong>,
                <strong>France</strong>,
                or
                <strong>Indonesia</strong>.
            </p>

        </div>

    `;


    searchInput.focus();

}


// ==========================================
// BOOK BUTTON
// ==========================================

function bookPlace(placeName) {

    alert(
        "Great choice! 🌎\n\n" +
        "You selected: " +
        placeName +
        "\n\n" +
        "Please contact us to plan your trip."
    );

}