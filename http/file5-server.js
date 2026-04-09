const http = require("http");
const queryString = require("querystring");

// handling url encoded data

const server = http.createServer((req, res) => {
  // when a form data is submitted we must use post request ..
  // bcuz it contains the form data of the user
  if (req.method === "POST" && req.url === "/submit") {
    // checking if request method is get or post ?
    let data = "";

    req.on("data", (chunk) => {
      data += chunk;
    });

    req.on("end", () => {
      const parsedData = queryString.parse(data);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "form data received ", parsedData }));
    });
  } else {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end(`page not found`);
  }
});

const PORT = 3000;
// to start server on the given port :
server.listen(PORT, () => {
  console.log(`the server is running at http://localhost:${PORT}`);
});
