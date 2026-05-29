const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("results");

function displayResults(items) {
  resultsContainer.innerHTML = "";

  if (!items || items.length === 0) {
    resultsContainer.innerHTML = "<p>No recommendations found.</p>";
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "result-card";

    card.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
    `;

    resultsContainer.appendChild(card);
  });
}

function searchRecommendations() {
  const keyword = searchInput.value.toLowerCase().trim();

  fetch("travel_recommendation_api.json")
    .then((response) => response.json())
    .then((data) => {
      console.log(data);

      if (keyword === "beach" || keyword === "beaches") {
        displayResults(data.beaches);
      } 
      else if (keyword === "temple" || keyword === "temples") {
        displayResults(data.temples);
      } 
      else if (keyword === "country" || keyword === "countries") {
        const countryCities = data.countries.flatMap((country) => country.cities);
        displayResults(countryCities);
      } 
      else {
        displayResults([]);
      }
    })
    .catch((error) => {
      console.error("Error fetching recommendations:", error);
      resultsContainer.innerHTML = "<p>Unable to load recommendations.</p>";
    });
}

function clearResults() {
  searchInput.value = "";
  resultsContainer.innerHTML = "";
}

searchBtn.addEventListener("click", searchRecommendations);
clearBtn.addEventListener("click", clearResults);