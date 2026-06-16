document.addEventListener("DOMContentLoaded", async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const coinId = urlParams.get("id");
  const apiKey = "CG-ejsoryc573tPuH9R6bb1X8M4";
  const options = {
    method: "GET",
    headers: { accept: "application/json", "x-cg-demo-api-key": apiKey },
  };

  const coinContainer = document.getElementById("coin-container");
  // const shimmerContainer = document.querySelector(".shimmer-container");
  const coinImage= document.getElementById("coin-image");
  const coinName = document.getElementById("coin-name");
  const coinDescription = document.getElementById("coin-description");
  
});
