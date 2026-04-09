const fs = require('fs')
const http = require('http')
const path = require ('path')
const os = require ('os')
const url = require('url')
const crypto = require ('crypto')
const sayHello = require('./greetings')
const maths = require ('./cmath')

// eg. of fs module 
//how to read data USING  file system 
fs.readFile('read.txt','utf8',(err,data)=>{
        if (err){
            console.error(err)
        }
        console.log(data)
})
// how to write in a file using file system 
const content = 'Hello, Node js'
fs.writeFile('output.txt',content,(err)=>{
    if (err){
        console.error(err)
    }
    console.log('file written successfully')
})

// eg of http module 
const server = http.createServer((req,res)=>{
    res.statusCode =200
    res.setHeader('Content-Type','text/plain')
    res.end('Hello , saiva')
    // end the response and send back to user 
})
// use of server object to create the server 
server.listen(3000,()=>{
    console.log('Server running at http://localhost:3000')
})

// example of path module 
const directory = 'user/local'
const fileName = 'read.txt'
const fullPath = path.join (directory,fileName)
console.log (fullPath)

// example of OS module 
console.log('Platform:',os.platform())
console.log('CPU Architecture:',os.arch()) 
console.log('Total Memory:',os.totalmem()) //data comes in byte divide it by 1024 
console.log('Free Memory:',os.freemem())

// example of url module 
// modern url parsing is used here .. no need to import the url 
const myUrl= new URL('https://example.com:8000/path/name?query=hello#hash')
console.log ('Host',myUrl.host)
console.log ('pathName',myUrl.pathname)
console.log ('SearchParams:',myUrl.searchParams.get('query')) // we added the params name that is query 

// example of crypto module 
const hash= crypto.createHash('sha256')
// there are multiple type of hashes and one is sha256
hash.update('hello saivaa')
// finalize hash and returns in hexadecimal string 
console.log(hash.digest('hex'))
// cryptographed the text 

// creating a custom code module and import and export it 
const message = sayHello('Saiva')
console.log (message)

// how to export multiple modules from a single file 
console.log (maths.add(5,4))
console.log (maths.subtract(5,4))