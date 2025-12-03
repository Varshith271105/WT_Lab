const http = require('http');

const port = process.argv[2] || 8000;

const routes = {
    '/':"home",
    '/student':'student page',
    '/teacher':'teacher page'
}

const server = http.createServer((req,res)=>{
    res.writeHead(200,{"Content-type":"text/html"});
    res.end(`<html><body><p>${routes[req.url] || "Invalid requests"}</p></body></html>`)
});

server.listen(port,()=>{console.log("listening!!!")})