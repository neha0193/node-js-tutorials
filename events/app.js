// how to create an event ?
const EventEmitter = require ('events')

// to create a new emitter 
const emitter = new EventEmitter()
// event instance 

// registering an event listner 

emitter.on('test1',()=>{
    console.log ('an event has occured in test 1 ')
})
// test 1 is event name 

// adding multiple listners to the same event 
// emitter.on('test1',()=>{
//     console.log ('another event has occured in test 1 ')
// })

// calling the event 
//emitter.emit('test1')

// removing the event listners 
// emitter.removeListener('test1')
// emitter.emit('test1')

// the above 2 lines will throw an error 
// bcuz after removing the event listner we still calling the same event 


// correcct way to remove a listner 
// function test1Handler() {
//     console.log('an event has occured in test 1')
// }
// emitter.on('test1', test1Handler)
// emitter.emit('test1')
// remove it
// emitter.removeListener('test1', test1Handler)
// emitter.emit('test1')   // no output now



// error handling in events ..

emitter.on ('error',(err)=>{
    console.error ('error event',err.message)
})

try {
    emitter.emit('test1')
    emitter.removeListener('test1')
    emitter.emit('test1')
    
} catch (error) {
    emitter.emit('error',error)
}