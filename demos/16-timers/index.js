setTimeout(function(){
    console.log('Après 1 seconde')
},0)
console.log('début')
for(let i = 0; i < 10000; i++) {
    console.log('i', i)
}
console.log('fin')