//  API request options

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    "x-cg-demo-api-key": "CG-ejsoryc573tPuH9R6bb1X8M4",
  },
};

const getFavorites = () => JSON.parse(localStorage.getItem("favorites")) || [];

const saveFavorites = (favorites) => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
};

const toggleFavorite = (coinId) => {
  let favorites = getFavorites();
  if (favorites.includes(coinId)) {
    favorites = favorites.filter((id) => id != coinId);
  } else {
    favorites.push(coinId);
  }

  saveFavorites(favorites);
  fetchFavoriteCoins();
};

// state variables
let coins = [];
let currentPage = 1;

const fetchFavoriteCoins = async () => {
  const favorites = getFavorites();
  const tableBody = document.querySelector("#favorite-table tbody");
  const noFavoriteMsg = document.getElementById("no-favorite");

  if (favorites.length === 0) {
    tableBody.innerHTML = "";
    noFavoriteMsg.style.display = "block";
    return;
  } else {
    noFavoriteMsg.style.display = "none";
  }
  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${favorites.join(",")}&order=market_cap_desc&per_page=100&page=1`,
      options,
    );
    if (!response.ok) {
      throw new Error("API failed");
    }
    data = await response.json();
    if (!data) {
      throw new Error("No data");
    }
    renderFavorites(data);
  } catch (err) {
    console.error(err);
    tableBody.innerHTML = "<p>Error fetching data</p>";
  }
};

// render a single row
const renderFavorites = (coins) => {
  const tableBody = document.querySelector("#favorite-table tbody");
  tableBody.innerHTML = "";
  coins.forEach((coin, index) => {
    const row = document.createElement("tr");
    row.classList.add("coin-row");
    row.dataset.coinId = coin.id;
    row.innerHTML = `
  <td>${index + 1}</td>
  <td><img src = "${coin.image}" width = "24" height="24"></td>
  <td>${coin.name}</td>
  <td>${coin.current_price}</td>
  <td>${coin.total_volume}</td>
  <td>${coin.market_cap}</td>
  <td>
    <i class="fa-solid fa-trash remove-icon" data-id="${coin.id}"></i>
  </td>
  `;
    tableBody.appendChild(row);
    row.addEventListener("click", (event) => {
      if (!event.target.closest(".remove-icon")) {
        window.location.href = `coin.html?id=${coin.id}`;
      }
    });
  });
};


document
  .querySelector("#favorite-table tbody")
  .addEventListener("click", (event) => {
    const removeIcon = event.target.closest(".remove-icon");

    if (!removeIcon) return;
    toggleFavorite(removeIcon.dataset.id);
  });

document.addEventListener("DOMContentLoaded", fetchFavoriteCoins);
