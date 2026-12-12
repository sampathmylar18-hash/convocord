const registerForm = document.getElementById("registerForm");
registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const name = document.getElementById("name").value;

  const response = await fetch("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  const data = await response.json();

  if (response.ok) {
    window.location.href = "login.html";
  } else {
    document.getElementById("error").innerHTML = data.message;
  }
});
const back = document.getElementById("backToLogin");
back.addEventListener("click", () => {
  window.location.href = "login.html";
});
