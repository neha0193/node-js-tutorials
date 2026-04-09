const http = require("http");
const url = require("url");

// creating a server
// handling get request
const server = http.createServer((req, res) => {
  // checking if the request is get or post
  if (req.method === "GET" && req.url === "/") {
    // send response to user
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Welcome to Home page");
  }
  // handling post request
  // checking if the request is get or post
  if (req.method === "POST" && req.url === "/submit") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "Data received ", data: body }));
    });
  }
  // handling query parameters
  // :3000?data=123 ..... here data is key
  // checking if the request is get or post
  if (req.method === "GET" && req.url.startsWith("/search")) {
    const queryObject = url.parse(req.url, true).query;
    // setting response headers
    res.writeHead(200, {
      "content-type": "application/json",
      "custom-header": "Node js server",
      "custom-tracking": "1234",
    }); // and this is how we set the response headers !!
    res.end(JSON.stringify({ message: "Query recived", queryObject }));
  } else {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("page not found ");
  }
});
PORT = 3000;
// to start server on the given port :
server.listen(PORT, () => {
  console.log(`the server is running at http://localhost:${PORT}`);
});
