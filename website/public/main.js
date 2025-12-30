fetch("http://localhost:3050/stats")
  .then(res => res.json())
  .then(data => {
    document.getElementById("serverCount").textContent = data.servers;
    document.getElementById("userCount").textContent = data.users;
    document.getElementById("botStatus").textContent = data.status;
  })
  .catch(() => {
    document.getElementById("botStatus").textContent = "offline";
  });
