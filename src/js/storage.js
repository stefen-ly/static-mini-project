function saveResult(result) {
  let data = JSON.parse(localStorage.getItem("results")) || [];

  data.push(result);

  localStorage.setItem("results", JSON.stringify(data));
}

function getLeaderboard() {
  let data = JSON.parse(localStorage.getItem("results")) || [];

  return data
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
}