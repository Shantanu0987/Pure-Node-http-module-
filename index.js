const fs = require("fs");
const users = require("./MOCK_DATA.json");
const http = require("http");

const server = http.createServer((req, res) => {
  // GET ALL USERS
  if (req.method === "GET" && req.url === "/users") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify(users));
  }

  // GET USER BY ID
  else if (req.method === "GET" && req.url.startsWith("/users/")) {
    const id = Number(req.url.split("/")[2]);
    const user = users.find((u) => u.id === id);

    if (!user) {
      res.writeHead(404, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "User not found" }));
    }

    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify(user));
  }

  // POST NEW USER
  else if (req.method === "POST" && req.url === "/users") {
    let body = "";

    // Collect incoming data chunks
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    // When all data received
    req.on("end", () => {
      const newUser = JSON.parse(body);

      const newUserWithId = {
        id: users.length + 1,
        ...newUser,
      };

      users.push(newUserWithId);

      fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        if (err) {
          res.writeHead(500, { "content-type": "application/json" });
          return res.end(JSON.stringify({ message: "Error saving data" }));
        }

        res.writeHead(201, { "content-type": "application/json" });
        return res.end(JSON.stringify(newUserWithId));
      });
    });
  }

  // Route not found
  else {
    res.writeHead(404, { "content-type": "text/plain" });
    return res.end("Route not found");
  }
});

server.listen(8000, () => {
  console.log("server started on 8000 port");
});
