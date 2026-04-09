const http = require("http");
const url = require("url");

// route Handler
const routes = {
  "/": (req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Welcome to Home page");
  },
  "/about": (req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("This is the about page");
  },
  "/notfound": (req, res) => {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("page not found");
  },
};

const server = http.createServer((req, res) => {
  const { pathname } = url.parse(req.url);

  if (routes[pathname]) {
    routes[pathname](req, res);
  } else {
    routes["/notfound"](req, res);
  }
});

PORT = 3000;
// to start server on the given port :
server.listen(PORT, () => {
  console.log(`the server is running at http://localhost:${PORT}`);
});
