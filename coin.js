document.addEventListener("DOMContentLoaded", async () => {
  const urlParams = new URLSearchParams(window.location.search);
  console.log(urlParams);
  const coinId = urlParams.get("id");
  console.log(coinId);
  const apiKey = "CG-ejsoryc573tPuH9R6bb1X8M4";
  const options = {
    method: "GET",
    headers: { accept: "application/json", "x-cg-demo-api-key": apiKey },
  };

  const coinContainer = document.getElementById("coin-container");
  const coinImage = document.getElementById("coin-image");
  const coinName = document.getElementById("coin-name");
  const coinDescription = document.getElementById("coin-description");
  const coinRank = document.getElementById("coin-rank");
  const coinPrice = document.getElementById("coin-price");
  const coinMarketCap = document.getElementById("coin-market-cap");
  const addToFavBtn = document.getElementById("add-to-fav-btn");

  async function fetchCoinData() {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}`,
        options,
      );
      const data = await response.json();
      displayCoinData(data);
    } catch (error) {
      console.error("Error in fetching data: ", error);
    }
  }

  function displayCoinData(coin) {
    if (!coin || !coin.market_data || !coin.image) {
      coinContainer.innerHTML =
        '<p style = "color: red;">Invalid coin data received.<p/>';
      return;
    }

    coinImage.src = coin.image.large;
    coinImage.alt = coin.name;
    coinName.textContent = coin.name;
    coinDescription.innerHTML = coin.description.en
      ? coin.description.en.split(", ")[0] + "."
      : "No description available";
    coinRank.textContent = coin.market_cap_rank || "N/A";
    coinPrice.textContent = coin.market_data.current_price.usd
      ? `$${coin.market_data.current_price.usd}`
      : "N/A";
    coinMarketCap.textContent = coin.market_data.market_cap.usd
      ? `$${coin.market_data.market_cap.usd}`
      : "N/A";

    updateFavoriteButton();
  }

  const getFavorites = () =>
    JSON.parse(localStorage.getItem("favorites")) || [];

  const toggleFavorite = (coinId) => {
    let favorites = getFavorites();
    if (favorites.includes(coinId)) {
      favorites = favorites.filter((id) => id != coinId);
    } else {
      favorites.push(coinId);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateFavoriteButton();
  };

  const updateFavoriteButton = () => {
    const favorites = getFavorites();
    addToFavBtn.textContent = favorites.includes(coinId)
      ? "Remove from favorites"
      : "Add to favorites";
  };

  addToFavBtn.addEventListener("click", () => toggleFavorite(coinId));

  await fetchCoinData();

  const ctx = document.getElementById("coin-chart");

  let coinChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label: "Price (USD)",
          data: [],
          borderColor: "yellow",
          backgroundColor: "rgba(238,188,29,0.2)",
          fill: true,
          borderWidth: 2,
          pointRadius: 3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
          title: { display: true, text: "Date" },
        },
        y: {
          beginAtZero: false,
          title: { display: true, text: "Price (USD)" },
          ticks: {
            callback: function (value) {
              return `$${value}`;
            },
          },
        },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: function (context) {
            return `$${context.parsed.y}`;
          },
        },
      },
    },
  });

  async function fetchChartData(days) {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`,
        options,
      );
      const data = await response.json();
      updateChart(data.prices);
    } catch (error) {
      console.error("Error fetching price data: ", error);
    }
  }

  function updateChart(prices) {
    const labels = prices.map((price) => {
      let data = new Date(price[0]);
      return data.toLocaleDateString();
    });

    const data = prices.map((price) => price[1]);

    coinChart.data.labels = labels;
    coinChart.data.datasets[0].data = data;
    coinChart.update();
  }

  const buttons = document.querySelectorAll(".button-container button");
  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      buttons.forEach((btn) => btn.classList.remove("active"));
      event.target.classList.add("active");
      const days =
        event.target.id === "24h" ? 1 : event.target.id === "30d" ? 30 : 90;
      fetchChartData(days);
    });
  });

  document.getElementById("24h").click();
});
