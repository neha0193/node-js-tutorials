const http = require("http");
const url = require("url");

// handling dynamic routes using node server 
//website.com/products/id

const server = http.createServer((req, res) => {
  const {pathname} = url.parse(req.url)
  // /user/123

  if (pathname.startsWith('/user/')) {
    const userId = pathname.split('/')[2]
    res.writeHead(200,{"content-type": "text/plain"})
    res.end(`User Id : ${userId}`);
    
  }else {
     res.writeHead(404, { "content-type": "text/plain" });
    res.end("Route not found");
  }
});

PORT = 3000;
// to start server on the given port :
server.listen(PORT, () => {
  console.log(`the server is running at http://localhost:${PORT}`);
});
