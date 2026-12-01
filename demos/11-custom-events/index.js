// Tout est événement avec Node
import { EventEmitter } from 'node:events'

const myCustomEvent = new EventEmitter()

// 1 événement est capable de 2 choses l'émission et la réception
// .on est l'alias de la fonction .addListener()
myCustomEvent.on('app:custom', function(params) {
    console.log('params app custom ', params)
})

myCustomEvent.on('app:custom2', function(params) {
console.log('params app custom2 ', params)
})

setTimeout(function(){
    myCustomEvent.emit('app:custom', 'string', {}, 45, true)
}, 5000)

setTimeout(function(){
    myCustomEvent.emit('app:custom2', [1,2,3,4,5])
}, 10000)