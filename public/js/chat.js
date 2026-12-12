const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "login.html";
} else {
  const socket = io({ auth: { token } });

  socket.on("connect_error", (err) => {
    localStorage.removeItem("token");
    window.location.href = "login.html";
  });

  const form = document.getElementById("form");
  const input = document.getElementById("input");
  const message = document.getElementById("messages");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value) {
      socket.emit("chat message", {
        message: input.value,
      });
      input.value = "";
    }
  });

  socket.on("chat message", (msg) => {
    const item = document.createElement("li");
    item.textContent = msg.Name + "\t:\t" + msg.message;
    message.appendChild(item);
  });

  socket.on("chat history", (messages) => {
    messages.forEach((msg) => {
      const item = document.createElement("li");
      item.textContent = msg.sender + "\t\t" + msg.message;
      message.appendChild(item);
    });
  });
}
