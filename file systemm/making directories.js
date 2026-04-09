const fs = require ('fs')

// to create a folder using async method 
//{ recursive: true } means ..
fs.mkdir('newDirectory', { recursive: true },(err)=>{
    if (err) {
       return console.error('error occured while creating a directory',err)
    }
    console.log ('Directory created successfully')
})//2 params one is foldername and 2 is callback function

// create a folder using synchronous method 
fs.mkdirSync('newDirectory2', { recursive: true })
console.log ('directory created successfully')

// recursive true means ..
// Node.js will create all missing parent folders automatically, instead of failing.

