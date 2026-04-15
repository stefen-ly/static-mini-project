function loadComponent(id, file) {
  fetch(file)
    .then(r => r.text())
    .then(d => document.getElementById(id).innerHTML = d);
}
function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

function setUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

function logout() {
  localStorage.removeItem("user");
  location.reload();
}

function loadUserUI() {
  const user = getUser();

  const userBox = document.getElementById("userBox");
  const signupBtn = document.getElementById("signupBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (user) {
    if (userBox) userBox.innerText = "" + user.name;

    if (signupBtn) signupBtn.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "block";
  } else {
    if (userBox) userBox.innerText = "";

    if (signupBtn) signupBtn.style.display = "block";
    if (logoutBtn) logoutBtn.style.display = "none";
  }
}

document.addEventListener("DOMContentLoaded", loadUserUI);