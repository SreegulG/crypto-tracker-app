//  API request options

const options = {
  method: "GET",
  Headers: {
    accept: "application/json",
    "x-cg-demo-api-key": "CG-ejsoryc573tPuH9R6bb1X8M4",
  },
};

// state variables
let coins = [];
let currentPage = 1;

const fetchCoins = async (page = 1) => {
  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=25&page=${page}`,
      options,
    );
    coins = await response.json();
  } catch (err) {
    console.error(err);
  }
};

const getFavorites = () => JSON.parse(localStorage.getItem("favorites")) || [];

// render a single row
const renderCoinRow = (coin, index, start, favorites) => {
  const isFavorites = favorites.includes(coin.id);
  const row = document.createElement("tr");

  row.setAttribute("data-id", coin.id);
  row.classList.add("coin-row");
  row.innerHTML = `
  <td>${start + index}</td>
  <td><img src = "${coin.image}" width = "24" height="24"></td>
  <td>${coin.name}</td>
  <td>${coin.current_price}</td>
  <td>${coin.total_volume}</td>
  <td>${coin.market_cap}</td>
  <td>
    <i class="fa-solid fa-star favorite-star ${isFavorites ? "favorite" : ""}" data-id="${coin.id}"></i>
  </td>
  `;
  return row;
};

// render table
const renderCoins = (coinsToDisplay, page, itemPerPage) => {
  const start = (page - 1) * itemPerPage + 1;
  const favorite = getFavorites();

  const tableBody = document.querySelector("#crypto-table tbody");

  if (!tableBody) {
    console.error("Table body element not found");
    return;
  }

  tableBody.innerHTML = "";
  coinsToDisplay.forEach((coin, index) => {
    const row = renderCoinRow(coin, index, start, favorite);
    tableBody.appendChild(row);
  });
};

const initializePage = async () => {
  coin = await fetchCoins(currentPage);

  if (coins.length == 0) {
    console.error("No coins data fetched!");
    return;
  }

  renderCoins(coins, currentPage, 25);
};

document.addEventListener("DOMContentLoaded", initializePage);

const saveFavorites = (favorites) => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
};

const toggleFavorite = (coinId) => {
  let favorites = getFavorites();
  console.log(favorites);
  if (favorites.includes(coinId)) {
    favorites = favorites.filter((id) => id != coinId);
  } else {
    favorites.push(coinId);
  }

  saveFavorites(favorites);
  return favorites;
};

const handleFavoriteClick = (coinId, iconElement) => {
  const favorites = toggleFavorite(coinId);
  iconElement.classList.toggle("favorite", favorites.includes(coinId));
};

document.addEventListener("click", (event) => {
  const icon = event.target.closest(".favorite-star");
  if (icon) {
    event.stopPropagation();
    const coinId = icon.dataset.id;
    handleFavoriteClick(coinId, icon);
  }

  const row = event.target.closest(".coin-row");
  console.log(row);
  if (row) {
    const coinId = row.getAttribute("data-id");
    window.location.href = `coin.html?id=${coinId}`;
  }
});
