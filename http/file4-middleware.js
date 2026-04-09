const http = require("http");
const url = require("url");

// middleware function for  log in request

function logRequest(req, res, next) {
  console.log(`${req.method} request made to ${req.url}`);
  next(req, res);
}

const server = http.createServer((req, res) => {
  logRequest(req, res, (req, res) => {
    const { pathname } = url.parse(req.url);
    // /user/123

    if (pathname.startsWith("/user/")) {
      const userId = pathname.split("/")[2];
      res.writeHead(200, { "content-type": "text/plain" });
      res.end(`User Id : ${userId}`);
    } else {
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("Route not found");
    }
  });
});
// this is how we can create multiple middleware and we can connect them

PORT = 3000;
// to start server on the given port :
server.listen(PORT, () => {
  console.log(`the server is running at http://localhost:${PORT}`);
});
