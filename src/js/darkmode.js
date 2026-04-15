function toggleDark() {
  document.documentElement.classList.toggle("dark");
  save("dark", document.documentElement.classList.contains("dark"));
}

function loadDark() {
  if (load("dark")) {
    document.documentElement.classList.add("dark");
  }
}