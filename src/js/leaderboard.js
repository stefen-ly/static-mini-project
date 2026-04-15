let lb = load("leaderboard") || [];

function addScore(name, score, cat) {
  lb.push({
    name,
    score,
    cat,
    date: new Date().toLocaleDateString()
  });

  lb.sort((a, b) => b.score - a.score);
  save("leaderboard", lb);
}

function render() {
  const table = document.getElementById("leaderboard");

  table.innerHTML = lb.map((u, i) => `
    <tr class="border-b">
      <td class="p-2">${i + 1}</td>
      <td class="p-2">${u.name}</td>
      <td class="p-2">${u.score}</td>
      <td class="p-2">${u.cat}</td>
      <td class="p-2">${u.date}</td>
    </tr>
  `).join("");
}