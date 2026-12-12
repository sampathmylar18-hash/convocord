const loginform = document.getElementById("loginForm");

loginform.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();
  if (response.ok) {
    localStorage.setItem("token", data.data);
    window.location.href = "index.html";
  } else {
    document.getElementById("error").innerHTML = data.message;
  }
});

const back = document.getElementById("backToRegister");
back.addEventListener("click", () => {
  window.location.href = "register.html";
});
