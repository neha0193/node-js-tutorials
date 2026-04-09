const fs = require ('fs')
const readline = require('readline') // to perform operations on a larger file , prebuild in node js 

// create a readable stream 
const readableStream = fs.createReadStream('read.txt',{encoding:'utf-8'})// 2 params filename and its encoding 
// use of readable stream to read the data 
readableStream.on('data',(chunk)=>{
    console.log (chunk)
})
readableStream.on('end',()=>{
    console.log ('finish reading the file ')
})
readableStream.on ('error',(err)=>{
    console.error ('Error',err)
})

// how to write a file using write stream  
const writableStream = fs.createWriteStream('output2.txt')
writableStream.write('Hello, ')
writableStream.write('Saivaa')
// if u have a large file u can write like this in chunks  
writableStream.end()
writableStream.on ("finish",()=>{
    console.log ('finished writing to the file ')
})

// piping streams ..
const writableStream2 = fs.createWriteStream('read-output.txt')
// a logic to read from another file and write it to a new file 
// to do this we can use piping 
readableStream.pipe(writableStream2)
writableStream2.on('finish',()=>{
    console.log ('file copied suceessfully')
})

//readlineee....
// operations on large file 
const rl = readline.createInterface({input:readableStream})
rl.on ('line',(line)=>{
    console.log ('Line:',line)
})

rl.on ('close',()=>{
    console.log ('finished processing the file ')
})
// the above 2 methods are very useful when working with large data like 1gb or more 